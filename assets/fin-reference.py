# Straight fin: analytical and central finite-difference verification.
import numpy as np
from math import sqrt, tanh
k,h,w,t,L,Tinf,Tbase=205.,25.,.04,.002,.04,300.,350.
A=w*t
P=2*(w+t)
m=sqrt(h*P/(k*A))
print('Heat rate [W]:', sqrt(h*P*k*A)*(Tbase-Tinf)*tanh(m*L))
print('Efficiency:',tanh(m*L)/(m*L))
for n in (10,20,40,80):
    x=np.linspace(0,L,n+1); dx=L/n
    exact=Tinf+(Tbase-Tinf)*np.cosh(m*(L-x))/np.cosh(m*L)
    M=np.zeros((n+1,n+1)); b=np.zeros(n+1)
    M[0,0]=1; b[0]=Tbase-Tinf
    for i in range(1,n):
        M[i,i-1:i+2]=[1,-2-(m*dx)**2,1]
    M[n,n-1:n+1]=[2,-2-(m*dx)**2]
    temp=np.linalg.solve(M,b)+Tinf
    print(n, 'intervals, max error [K]:', np.max(np.abs(temp-exact)))
