"""Reproducible, self-contained engineering portfolio demonstrations.
Synthetic inputs; no customer, laboratory, or proprietary data.
Requires Python 3, NumPy, SciPy, Matplotlib, Pillow.
Run: python engineering-studies.py --output path/to/assets
"""
import argparse
import csv
import json
from pathlib import Path
import numpy as np
from scipy.sparse import diags, eye, kron
from scipy.sparse.linalg import spsolve
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import NullFormatter
from matplotlib.patches import Rectangle
from PIL import Image
ap=argparse.ArgumentParser()
ap.add_argument("--output",type=Path,default=Path(__file__).resolve().parent)
args=ap.parse_args()
out=args.output; images=out/"images"; data=out/"study-data"
images.mkdir(parents=True,exist_ok=True);data.mkdir(parents=True,exist_ok=True)
plt.rcParams.update({"font.family":"DejaVu Sans","font.size":11,"axes.titlesize":13,"axes.labelsize":11,
    "axes.spines.top":False,"axes.spines.right":False,"axes.edgecolor":"#9bb0ba",
    "axes.labelcolor":"#17384a","xtick.color":"#395567","ytick.color":"#395567","text.color":"#17384a",
    "figure.facecolor":"white","axes.facecolor":"white","savefig.facecolor":"white"})
teal="#087569";blue="#244e73";orange="#c56838";gray="#8799a5"
def webp(fig,name):
    tmp=images/(name+".png")
    fig.savefig(tmp,dpi=150,bbox_inches="tight",pad_inches=.14)
    with Image.open(tmp) as im: im.convert("RGB").save(images/(name+".webp"),"WEBP",quality=89,method=6)
    tmp.unlink();plt.close(fig)
def write_csv(name,headers,rows):
    with open(data/name,"w",newline="") as f: w=csv.writer(f);w.writerow(headers);w.writerows(rows)
# 1. Fully developed laminar flow in rectangular duct: solve -laplacian(u)=G/mu.
rho,mu,L,Q=998.2,.001002,2.,.5e-3/60
def exact_conductance(a,b):
    a,b=max(a,b),min(a,b)
    n=np.arange(1,1000,2,dtype=float)
    return a*b**3/(12*mu)*(1-192*b/(np.pi**5*a)*np.sum(np.tanh(n*np.pi*a/(2*b))/n**5))
def duct(a,b,ny):
    nx=round(ny*a/b);dx=a/nx;dy=b/ny
    X=diags([-np.ones(nx-2),2*np.ones(nx-1),-np.ones(nx-2)],[-1,0,1],format="csr")/dx**2
    Y=diags([-np.ones(ny-2),2*np.ones(ny-1),-np.ones(ny-2)],[-1,0,1],format="csr")/dy**2
    M=kron(eye(ny-1,format="csr"),X)+kron(Y,eye(nx-1,format="csr"))
    uu=spsolve(M.tocsr(),np.full((ny-1)*(nx-1),1/mu))
    conductance=uu.sum()*dx*dy; G=Q/conductance
    u=np.zeros((ny+1,nx+1));u[1:-1,1:-1]=uu.reshape(ny-1,nx-1)*G
    return nx,ny,np.linspace(0,a,nx+1),np.linspace(0,b,ny+1),u,G*L,abs(conductance-exact_conductance(a,b))/exact_conductance(a,b)*100
a,b=.020,.005
duct_rows=[]
for n in [12,24,48,96]:
    nx,ny,x,y,u,dp,err=duct(a,b,n)
    duct_rows.append((nx,ny,dp,err))
dp_exact=Q*L/exact_conductance(a,b)
dh=2*a*b/(a+b);re=rho*(Q/(a*b))*dh/mu
assert duct_rows[-1][-1]<.05 and all(duct_rows[i+1][-1]<duct_rows[i][-1] for i in range(3))
heights=np.array([.005,.0075,.010]);dps=[Q*L/exact_conductance(a,h) for h in heights]
write_csv("duct-refinement.csv",["nx_intervals","ny_intervals","pressure_drop_Pa","flow_conductance_rel_error_percent"],duct_rows)
write_csv("duct-height-sweep.csv",["width_mm","height_mm","flow_L_min","pressure_drop_Pa","Re_Dh"],[(a*1000,h*1000,Q*60000,p,rho*Q/(a*h)*(2*a*h/(a+h))/mu) for h,p in zip(heights,dps)])
fig,ax=plt.subplots(figsize=(7.4,4.3),layout="constrained")
im=ax.contourf(x*1e3,y*1e3,u,levels=25,cmap="viridis")
cl=ax.contour(x*1e3,y*1e3,u,levels=5,colors="white",linewidths=.55,alpha=.65)
ax.clabel(cl,fmt="%.02f",fontsize=8); ax.set_aspect("equal")
ax.set(xlabel="Duct width [mm]",ylabel="Height [mm]",title="Axial velocity in a rectangular water duct")
ax.set_xticks([0,5,10,15,20]);fig.colorbar(im,ax=ax,orientation="horizontal",label="Axial velocity [m/s]",shrink=.7,pad=.22)
webp(fig,"duct-field")
fig,axs=plt.subplots(1,2,figsize=(9.5,3.8),layout="constrained")
axs[0].loglog([r[1] for r in duct_rows],[r[3] for r in duct_rows],"o-",color=teal,lw=2.5,label="Conductance error")
ref=duct_rows[0][3]*(12/np.array([12,24,48,96]))**2
axs[0].loglog([12,24,48,96],ref,"--",color=gray,label="Second-order slope")
axs[0].set(xlabel="Intervals across height",ylabel="Relative error [%]",title="Grid refinement");axs[0].set_xticks([12,24,48,96],labels=["12","24","48","96"]);axs[0].xaxis.set_minor_formatter(NullFormatter());axs[0].legend(fontsize=8,frameon=False);axs[0].grid(alpha=.17,which="both")
bars=axs[1].bar(["5.0","7.5","10.0"],dps,color=[teal,blue,"#78aeb1"],width=.6)
axs[1].bar_label(bars,fmt="%.1f Pa",padding=3,fontsize=10);axs[1].set_ylim(0,max(dps)*1.22)
axs[1].set(xlabel="Duct height [mm] · width 20 mm",ylabel="Pressure drop [Pa]",title="Fixed-flow design comparison");axs[1].grid(axis="y",alpha=.17)
webp(fig,"duct-verification")
# 2. Thin heat spreader: cell-centred finite volume, uniform one-face convection, adiabatic edges.
LX,LY=.12,.08; power=20.; Tamb=300.; hconv=65.; footprint=(.045,.075,.03,.05)
def heat_solve(nx,ny,k,t,h,source=None):
    dx=LX/nx;dy=LY/ny;x=(np.arange(nx)+.5)*dx;y=(np.arange(ny)+.5)*dy
    def insulated(n,d):
        diag=np.full(n,2.);diag[[0,-1]]=1.
        return diags([-np.ones(n-1),diag,-np.ones(n-1)],[-1,0,1],format="csr")/d**2
    M=(k*t*(kron(eye(ny,format="csr"),insulated(nx,dx))+kron(insulated(ny,dy),eye(nx,format="csr")))+h*eye(nx*ny,format="csr")).tocsr()
    if source is None:
        xa,xb,ya,yb=footprint
        wx=np.maximum(0,np.minimum(x+dx/2,xb)-np.maximum(x-dx/2,xa))/dx
        wy=np.maximum(0,np.minimum(y+dy/2,yb)-np.maximum(y-dy/2,ya))/dy
        q=power/((xb-xa)*(yb-ya))*wy[:,None]*wx[None,:]
    else:q=source(*np.meshgrid(x,y))
    theta=spsolve(M,q.ravel()).reshape(ny,nx)
    P_in=q.sum()*dx*dy;P_out=h*theta.sum()*dx*dy
    return x,y,Tamb+theta,P_in,P_out,abs(P_in-P_out)/abs(P_in)*100
k,t=205.,.004
heat_rows=[]
for nx,ny in [(24,16),(48,32),(96,64),(192,128)]:
    xh,yh,T,Pin,Pout,eb=heat_solve(nx,ny,k,t,hconv)
    heat_rows.append((nx,ny,float(T.max()),float(T.mean()),Pin,Pout,eb))
assert max(r[-1] for r in heat_rows)<1e-5
assert abs(heat_rows[-1][2]-heat_rows[-2][2])<.2
# Uniform source equals P/(area h) and manufactured insulated cosine solution.
xu,yu,Tu,*_=heat_solve(48,32,k,t,hconv,lambda X,Y:np.full_like(X,power/(LX*LY)))
uniform_err=float(np.max(np.abs(Tu-(Tamb+power/(LX*LY*hconv)))))
mrows=[]
for nx,ny in [(12,8),(24,16),(48,32),(96,64)]:
    base=power/(LX*LY*hconv); amp=2.;lam=(np.pi/LX)**2
    xm,ym,Tm,*_=heat_solve(nx,ny,k,t,hconv,lambda X,Y:hconv*base+(hconv+k*t*lam)*amp*np.cos(np.pi*X/LX))
    Tex=Tamb+base+amp*np.cos(np.pi*xm[None,:]/LX)
    mrows.append((nx,ny,float(np.max(np.abs(Tm-Tex)))))
assert uniform_err<1e-8 and mrows[-1][-1]<.001 and mrows[-1][-1]<mrows[0][-1]/30
options=[("Aluminum 2 mm",205.,.002),("Aluminum 4 mm",205.,.004),("Aluminum 6 mm",205.,.006),("Copper 4 mm",390.,.004)]
material=[]
for name,kk,tt in options:
    xx,yy,Tmat,pi,po,er=heat_solve(96,64,kk,tt,hconv)
    material.append((name,kk,tt*1000,float(Tmat.max()),float(Tmat.mean()),er))
assert material[0][3]>material[1][3]>material[2][3] and material[-1][3]<material[1][3]
write_csv("spreader-refinement.csv",["nx_cells","ny_cells","max_cell_temperature_K","mean_temperature_K","input_power_W","convective_power_W","relative_energy_imbalance_percent"],heat_rows)
write_csv("spreader-manufactured.csv",["nx_cells","ny_cells","max_temperature_error_K"],mrows)
write_csv("spreader-options.csv",["option","k_W_mK","thickness_mm","peak_temperature_K","mean_temperature_K","energy_imbalance_percent"],material)
fig,ax=plt.subplots(figsize=(7.4,5.0),layout="constrained")
im=ax.contourf(xh*1000,yh*1000,T-273.15,levels=24,cmap="inferno")
cl=ax.contour(xh*1000,yh*1000,T-273.15,levels=6,colors="white",linewidths=.6,alpha=.65)
ax.clabel(cl,fmt="%.1f",fontsize=8)
xa,xb,ya,yb=footprint
ax.add_patch(Rectangle((xa*1000,ya*1000),(xb-xa)*1000,(yb-ya)*1000,fill=False,edgecolor="#ecf1f3",linestyle="--",linewidth=1.8))
ax.set(xlabel="Plate width [mm]",ylabel="Plate height [mm]",title="20 W heat spreader · steady temperature field")
ax.set_aspect("equal");fig.colorbar(im,ax=ax,label="Temperature [°C]",shrink=.86)
webp(fig,"spreader-field")
fig,axs=plt.subplots(1,2,figsize=(9.8,4.2),layout="constrained")
names=[r[0].replace("Aluminum","Al").replace("Copper","Cu") for r in material]
vals=[r[3]-273.15 for r in material];mean=heat_rows[-1][3]-273.15
bars=axs[0].bar(names,[v-mean for v in vals],color=[gray,teal,blue,orange],width=.67)
axs[0].bar_label(bars,labels=[f"{v:.1f}°C peak" for v in vals],padding=3,fontsize=8)
axs[0].set_ylim(0,max(v-mean for v in vals)*1.28);axs[0].set(ylabel="Peak rise above area mean [K]",title="Material / thickness sensitivity");axs[0].tick_params(axis="x",labelrotation=20);axs[0].grid(axis="y",alpha=.18)
axs[1].loglog([r[0] for r in mrows],[r[2] for r in mrows],"o-",lw=2.5,color=teal,label="Manufactured solution")
axs[1].loglog([r[0] for r in mrows],mrows[0][2]*(12/np.array([r[0] for r in mrows]))**2,"--",color=gray,label="Second-order slope")
axs[1].set(xlabel="Cells across width",ylabel="Maximum temperature error [K]",title="Independent numerical check")
axs[1].set_xticks([12,24,48,96],labels=["12","24","48","96"]);axs[1].xaxis.set_minor_formatter(NullFormatter());axs[1].grid(alpha=.16,which="both");axs[1].legend(fontsize=8,frameon=False)
webp(fig,"spreader-verification")
# 3. Prandtl lifting-line (inviscid, small-incidence, idealised finite wing).
span,chord,V,rho_air,a0=1.2,.24,25.,1.225,2*np.pi
S=span*chord;AR=span**2/S
def wing(N,alpha_deg,elliptical=False):
    th=np.arange(1,N+1)*np.pi/(N+1); n=np.arange(1,N+1)
    c=(4*S/(np.pi*span)*np.sin(th)) if elliptical else np.full_like(th,chord)
    basis=np.sin(th[:,None]*n)
    M=(4*span/(a0*c[:,None])+n[None,:]/np.sin(th)[:,None])*basis
    A=np.linalg.solve(M,np.full(N,np.deg2rad(alpha_deg)))
    CL=np.pi*AR*A[0]; CDi=np.pi*AR*np.sum(n*A*A); e=A[0]**2/np.sum(n*A*A)
    tt=np.linspace(0,np.pi,301); y=-span/2*np.cos(tt)
    gamma=2*span*V*(np.sin(tt[:,None]*n)@A)
    load=rho_air*V*gamma
    return CL,CDi,e,y,load
q=.5*rho_air*V**2
wing_rows=[]
for N in [9,17,33,65]:
    cl,cdi,e,*_=wing(N,6.)
    wing_rows.append((N,cl,cdi,e,q*S*cl,q*S*cdi))
cl,cdi,e,yw,load=wing(65,6)
cle,cde,ee,ye,le=wing(65,6,True)
cl_ref=a0*np.deg2rad(6)/(1+a0/(np.pi*AR))
ellipse_err=100*abs(cle-cl_ref)/cl_ref
assert ellipse_err<1e-8 and abs(ee-1)<1e-9
assert abs(wing_rows[-1][1]-wing_rows[-2][1])/cl<.0005
assert abs(np.trapezoid(load,yw)-q*S*cl)/(q*S*cl)<.0002
angles=np.array([2.,4.,6.,8.]); sweep=[]
for angle in angles:
    c1,c2,ee1,*_=wing(65,angle)
    sweep.append((angle,c1,c2,ee1,q*S*c1,q*S*c2))
write_csv("wing-resolution.csv",["collocation_points","CL_magnitude","CD_induced","span_efficiency","downforce_N","induced_drag_N"],wing_rows)
write_csv("wing-incidence.csv",["inverted_incidence_deg","CL_magnitude","CD_induced","span_efficiency","downforce_N","induced_drag_N"],sweep)
write_csv("wing-span-load.csv",["span_position_m","spanwise_load_N_per_m"],zip(yw,load))
fig,ax=plt.subplots(figsize=(7.4,4.3),layout="constrained")
ax.fill_between(yw,load,0,color="#c2e3de",alpha=.9);ax.plot(yw,load,color=teal,lw=2.6,label="Rectangular wing")
ax.plot(ye,le,color=blue,lw=1.6,ls="--",label="Elliptical planform · same area/span")
ax.set(xlabel="Spanwise position [m]",ylabel="Downward load [N/m]",title="Idealised inverted wing · spanwise load at 6°")
ax.set_xlim(-span/2,span/2);ax.set_ylim(bottom=0);ax.grid(alpha=.18);ax.legend(loc="lower center",fontsize=9,frameon=False)
webp(fig,"wing-load")
fig,axs=plt.subplots(1,2,figsize=(9.6,3.8),layout="constrained")
axs[0].plot(angles,[r[4] for r in sweep],"o-",color=teal,lw=2.5)
axs[0].set(xlabel="Inverted incidence [deg]",ylabel="Downforce magnitude [N]",title="Small-angle downforce estimate")
axs[1].plot([r[4] for r in sweep],[r[5] for r in sweep],"o-",color=orange,lw=2.5)
axs[1].set(xlabel="Downforce magnitude [N]",ylabel="Induced drag [N]",title="Induced drag only")
for ax in axs:ax.grid(alpha=.18)
webp(fig,"wing-sweep")
# Actual MAC layout illustration, not a solver output.
fig,ax=plt.subplots(figsize=(6.8,3.9),layout="constrained")
for i in range(5):
    ax.plot([i,i],[0,3],color="#a3bfc4",lw=1.1)
for j in range(4):
    ax.plot([0,4],[j,j],color="#a3bfc4",lw=1.1)
X,Y=np.meshgrid(np.arange(.5,4,1),np.arange(.5,3,1))
ax.scatter(X,Y,s=47,color="#1a677a",zorder=4,label="Pressure p at cell centres")
ux,uy=np.meshgrid(np.arange(5),np.arange(.5,3,1));vx,vy=np.meshgrid(np.arange(.5,4,1),np.arange(4))
ax.quiver(ux,uy,np.ones_like(ux)*.24,np.zeros_like(ux),angles="xy",scale_units="xy",scale=1,color="#0b8d74",width=.008,label="u on vertical faces")
ax.quiver(vx,vy,np.zeros_like(vx),np.ones_like(vx)*.24,angles="xy",scale_units="xy",scale=1,color="#cc7540",width=.008,label="v on horizontal faces")
ax.set(xlim=(-.3,4.45),ylim=(-.25,3.4),title="Staggered Marker-and-Cell grid");ax.set_aspect("equal");ax.axis("off")
ax.legend(loc="lower center",bbox_to_anchor=(.5,-.16),ncol=1,fontsize=9,frameon=False)
webp(fig,"mac-grid")
summary={"duct":{"pressure_exact_Pa":dp_exact,"pressure_finest_Pa":duct_rows[-1][2],"relative_conductance_error_percent":duct_rows[-1][3],"Re":re,"peak_m_s":float(u.max()),"height_comparison_Pa":dps,"refinement":duct_rows},"spreader":{"peak_K":heat_rows[-1][2],"mean_K":heat_rows[-1][3],"energy_imbalance_percent":heat_rows[-1][-1],"uniform_check_max_K":uniform_err,"manufactured_final_error_K":mrows[-1][-1],"refinement":heat_rows,"manufactured":mrows,"options":material},"wing":{"downforce_N":q*S*cl,"induced_drag_N":q*S*cdi,"CL_magnitude":cl,"CDi":cdi,"span_efficiency":e,"elliptical_CL":cle,"elliptical_reference_CL":cl_ref,"elliptical_error_percent":ellipse_err,"refinement":wing_rows,"sweep":sweep}}
(data/"study-summary.json").write_text(json.dumps(summary,indent=2)+"\n")
print(json.dumps(summary,indent=2))
