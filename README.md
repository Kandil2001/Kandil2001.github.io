# Ahmed Kandil Portfolio Website

![Status](https://img.shields.io/badge/Status-Active-2ea44f)
![Platform](https://img.shields.io/badge/Platform-GitHub%20Pages-blue)
![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JavaScript-orange)
[![Static site checks](https://github.com/Kandil2001/Kandil2001.github.io/actions/workflows/static-site-checks.yml/badge.svg)](https://github.com/Kandil2001/Kandil2001.github.io/actions/workflows/static-site-checks.yml)

Personal portfolio website for computational engineering, CFD, numerical solver development, scientific computing, and HPC.

Website: **https://kandil2001.github.io**


## Positioning

The site presents Ahmed Kandil as a:

> **Computational Engineer focused on CFD, HPC, and scientific computing**

The portfolio emphasizes the ability to:

- understand and explain physical problems
- build numerical solvers from governing equations
- document assumptions and boundary conditions
- monitor convergence and compare with reference data
- benchmark implementations across languages and programming models
- communicate limitations without overstating results

## Current homepage structure

1. Computational-engineering introduction and Upwork profile
2. Summary card with current research, programming, and HPC background
3. Evidence strip for numerical methods, scientific software, validation, and HPC
4. Featured work-in-progress lid-driven cavity comparison project
5. Six selected project case studies and self-contained engineering reference examples
6. Engineering services and Upwork contact
7. Engineering and research experience
8. Education, credentials and Formula Student leadership
9. Technical skills and simulation tools
10. Contact, downloadable public CV, LinkedIn, GitHub, Upwork, and ORCID

## Project status language

The website distinguishes between:

- **work in progress:** the multi-language lid-driven cavity comparison
- **Phase 2 verified:** the individual staggered MAC-grid C++ cavity project (selected regression set, not a full converged matrix)
- **completed baseline implementations:** MATLAB, LBM, TSP, Rust, and JuPedSim studies

This matches the status used in the GitHub profile and repository READMEs.

## Main files

```text
index.html          homepage and recruiter-facing summary
cv.html             printable public CV and download link
style.css           responsive website styling
script.js           project-page navigation behavior
projects/           individual project case studies
assets/             images, shared case-study styling, translations and reference source
Ahmed_Kandil_CV.pdf  two-page public résumé, December 2026
sitemap.xml         public pages exposed to search engines
robots.txt          crawler access and sitemap reference
.github/workflows/  static-site validation workflow
```

## Published project pages

The portfolio includes case studies for:

- Lid-Driven Cavity Solver Comparison
- Lid-Driven Cavity C++ Solver
- Lid-Driven Cavity MATLAB Solver
- D2Q9 Lattice Boltzmann Poiseuille Solver
- Rust FVM Heat-Conduction Solver
- Distributed TSP Solver
- JuPedSim Evacuation Analysis
- Interactive analytical pipe-flow calculator
- Engineering Reference Lab (pressure loss, analytical/numerical fin comparison, illustrative aerodynamic loads, solver troubleshooting)

Each case study should remain consistent with the corresponding repository regarding status, methods, results, and limitations.

## Reproducible applied engineering demonstrations

The website now includes three original, synthetic-input reference demonstrations:
- Rectangular duct pressure loss (finite-difference Poisson solve, analytical conductance comparison and channel-height sensitivity).
- Thin heat spreader (conservative finite-volume conduction/convection, manufactured solution and energy balance, thickness/material comparison).
- Idealised inverted finite wing (Prandtl lifting-line collocation, elliptical analytical regression, induced drag only).

They are not client, employer, or experimentally validated projects. Reproduce the tables and charts with Python, NumPy, SciPy, Matplotlib and Pillow:

```sh
python -m pip install -r assets/study-requirements.txt
python assets/engineering-studies.py --output assets
```

The script executes verification assertions and produces the WebP figures and CSV/JSON data in assets. The original reference calculator and fin example remain available.

## Automated site check

The `Static site checks` GitHub Actions workflow validates:

- required homepage, CV, and project pages
- relative links and local assets in HTML files
- sitemap entries
- removed placeholder and stale repository references

The workflow is intentionally read-only. It does not create visitor-count commits or modify branches.

## Technology

The site uses static HTML, CSS, and JavaScript; the standalone numerical fin reproduction script uses NumPy. The freelance landing page retains noindex/nofollow and Upwork-only contact.

This keeps it:

- fast
- easy to host
- easy to review
- accessible without a build system
- reliable on GitHub Pages

## GitHub Pages setup

Publish from:

```text
Branch: main
Directory: repository root
```

## Maintenance checklist

When a project changes:

1. update its repository README
2. update the GitHub profile README
3. update the corresponding portfolio case study
4. check that numbers, status, terminology, and limitations match
5. update the sitemap when adding or removing a page
6. verify internal links and mobile layout
7. confirm that the static-site workflow passes

## Contact

- Email: `a.akandil@outlook.com`
- GitHub: `Kandil2001`
- Portfolio: `kandil2001.github.io`
- Upwork: https://www.upwork.com/freelancers/~01cf949a9edebb7564
- ORCID: `0009-0007-2724-4565`

## Author

Ahmed Kandil — [LinkedIn](https://www.linkedin.com/in/ahmed-kandil03/) · [GitHub](https://github.com/Kandil2001) · [ORCID](https://orcid.org/0009-0007-2724-4565)

## Homepage refresh

The public homepage uses `assets/home-v3.css` for the editorial layout, public benchmark figures and links to the separate freelance portfolio. `projects/pipe-flow-reference.html` is a standalone analytical reference calculator with explicit laminar-flow assumptions and CSV export. The original CV PDF and existing freelance portfolio are unchanged.

