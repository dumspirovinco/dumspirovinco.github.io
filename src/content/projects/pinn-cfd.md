---
title: PINN Dual-Stage CFD Surrogate
tagline: Physics-informed neural networks that emulate CFD at a fraction of the compute.
kind: academic
role: UGP under Prof. Ashok De
period: Jan – May 2025
order: 11
stack: [PyTorch, Physics-Informed NNs, Ansys Fluent]
metrics:
  - { value: "100", label: "airfoils in the curated dataset" }
  - { value: "5.2%", label: "error on lift coefficient (Cl)" }
  - { value: "7.8%", label: "error on drag coefficient (Cd)" }
roles: [ai]
---

A **Physics-Informed Neural Network** surrogate that emulates high-fidelity CFD.

- A **dual-stage network** trained on CFD data with physics-consistent loss terms, so predictions respect the governing equations.
- Curated a 100-airfoil aerodynamic dataset.
- Reached 5.2% error on Cl and 7.8% on Cd.
