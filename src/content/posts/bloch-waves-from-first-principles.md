---
title: "Bloch Waves from First Principles"
description: "A visual, first-principles introduction to Bloch waves: how a periodic material leads to a repeating local field pattern with a phase that advances from one unit cell to the next."
pubDate: '2026-11-29'
category: 'Photonic Crystals'
heroImage: '../../assets/bloch-waves/bloch-theorem-tile.png'
homeFeatured: true
draft: false
---

![Repeating unit cells with phase advancing by ka and the Bloch wave relations](../../assets/bloch-waves/bloch-theorem-opening.png)

Bloch’s theorem often arrives as an equation:

$$
\boxed{E_k(x)=u_k(x)e^{ikx}}.
$$

To understand it, start with a material that repeats in space. Each unit cell has the same structure, so equivalent positions in neighbouring cells have the same physical surroundings. A wave can respond to that repetition while accumulating a phase as it moves through the lattice.

The Bloch form separates these two ingredients: **a periodic local field pattern and a phase that advances from cell to cell**. We can build that picture one step at a time.

## 1. Start with an ordinary travelling wave

In a uniform medium, a plane wave travelling along $x$ can be written as

$$
E(x,t)=E_0e^{i(kx-\omega t)},
$$

where $E_0$ is the complex amplitude, $k$ is the wavevector, and $\omega$ is the angular frequency. The physical electric field is the real part of this expression.

At a fixed time, moving a distance $a$ changes the phase by $ka$:

$$
E(x+a,t)=e^{ika}E(x,t).
$$

There is no repeating material structure here. The spatial variation comes entirely from the factor $e^{ikx}$.

We will use this sign convention throughout. With the conjugate convention, the signs in the phase factors reverse; the physical predictions remain the same when the convention is used consistently.

## 2. Now make the material periodic

Suppose the permittivity repeats every distance $a$:

$$
\boxed{\varepsilon(x+a)=\varepsilon(x)}.
$$

The distance $a$ is the **lattice period**. For example, a stack of alternating dielectric layers has a unit cell containing one layer of each material. Repeating that pair builds the periodic structure.

The key property is translation symmetry: move by one lattice period, and the material looks the same again. This symmetry belongs to the medium. We have not yet said how the electromagnetic field must behave.

## 3. Imagine one unit cell

Picture a unit cell as a pearl, with a small field pattern inside it.

![Single unit cell represented as a pearl with a local field pattern](../../assets/bloch-waves/bloch-01-single-unit-cell.png)

The pearl represents one piece of the structure. The coloured pattern represents the periodic part of the field, $u_k(x)$, within that cell. It is a schematic illustration, rather than a calculated electromagnetic field.

Keeping the material and the field distinct helps: the unit cell describes what repeats in the structure, while $u_k$ describes the local field pattern associated with a particular mode.

## 4. Repeat the unit cell

Now place identical pearls along a straight string.

![Repeated unit cells represented as identical pearls on a straight string](../../assets/bloch-waves/bloch-02-periodic-cells.png)

Each pearl occupies an equivalent place in the repeating structure. The same local coordinates, measured from the start of a cell, identify the same material environment in every cell.

That gives us the repeated structure. To describe a Bloch wave, we also need to account for the phase difference between cells.

## 5. Bloch’s theorem

For an ideal periodic medium, the electromagnetic modes can be chosen in the form

$$
\boxed{E_k(x,t)=u_k(x)e^{i(kx-\omega t)}},
$$

with

$$
\boxed{u_k(x+a)=u_k(x)}.
$$

Here we use one spatial dimension and one field component to keep the notation simple. We begin with a propagating mode whose $k$ is real.

The function $u_k(x)$ contains the detailed variation within a unit cell and repeats with the lattice. The factor $e^{ikx}$ accounts for the phase progression through the crystal. The common time dependence is $e^{-i\omega t}$; from this point onward, we will leave it implicit and write the spatial field as $E_k(x)$.

## 6. What exactly repeats?

The periodic function $u_k$ repeats exactly. The complete complex field generally acquires a phase factor when we move to the next cell.

To see this, evaluate the field one period farther along:

$$
\begin{aligned}
E_k(x+a)
&=u_k(x+a)e^{ik(x+a)}\\
&=u_k(x)e^{ikx}e^{ika}\\
&=e^{ika}E_k(x).
\end{aligned}
$$

Therefore,

$$
\boxed{E_k(x+a)=e^{ika}E_k(x)}.
$$

Equivalent points in neighbouring cells have the same local field structure, multiplied by a constant phase factor. The complete field repeats exactly after one cell only when $e^{ika}=1$.

## 7. Use the bead string to imagine phase progression

The pearl string now carries two ideas. The identical pearls represent the repeated cells and their periodic field pattern. Moving from one pearl to the next introduces the factor $e^{ika}$.

Bending the string into a wave gives a visual cue for this progression:

![A string of repeated unit cells shaped into a larger wave](../../assets/bloch-waves/bloch-03-string-wave-analogy.png)

The bending is an analogy. Bloch phase is a complex phase, rather than a physical displacement of the crystal. The material can remain perfectly straight while its electromagnetic field acquires a phase from cell to cell.

## 8. Return to the unit-cell picture

Place the cells side by side again, and separate the repeating local pattern from the accumulated phase.

![Repeated unit cells with the same local field pattern and a progressive phase](../../assets/bloch-waves/bloch-04-phase-progressing-cells.png)

Write a position in cell $n$ as

$$
x=na+\xi,
$$

where $n$ labels the cell and $\xi$ is the position within it. Periodicity gives $u_k(na+\xi)=u_k(\xi)$, so

$$
E_k(na+\xi)
=\underbrace{u_k(\xi)e^{ik\xi}}_{\text{field profile within one cell}}
\,e^{ikna}.
$$

For a fixed mode, the marked field profile is the same function of $\xi$ in every cell. The cell-dependent factor is $e^{ikna}$.

At corresponding positions, defining $E_n=E_k(na+\xi)$ gives

$$
\boxed{E_{n+1}=E_ne^{ika}}.
$$

This also makes a useful distinction: $u_k$ is the periodic factor, while the full field profile within one cell includes $e^{ik\xi}$ as well.

## 9. Compare the same point in neighbouring cells

Choose one relative position inside a cell, then mark the corresponding position in each neighbouring cell:

```text
cell 0          cell 1          cell 2          cell 3
|----•----|     |----•----|     |----•----|     |----•----|
     x              x+a             x+2a             x+3a
```

The complex field values follow

$$
\begin{aligned}
E_k(x+a)&=E_k(x)e^{ika},\\
E_k(x+2a)&=E_k(x)e^{i2ka},\\
E_k(x+3a)&=E_k(x)e^{i3ka}.
\end{aligned}
$$

A phasor makes the phase change easy to imagine. For example, if $ka=\pi/4$, its arrow rotates by $45^\circ$ per cell. Its length stays constant for real $k$.

The phase is being compared at equivalent positions. Fields at different positions *within* one cell can have different magnitudes and phases.

## 10. Separate the periodic pattern and the phase factor

The two factors in

$$
E_k(x)=u_k(x)e^{ikx}
$$

play different roles.

**The periodic part, $u_k(x)$,** describes the field’s local variation and satisfies $u_k(x+a)=u_k(x)$. It can be complex and need not look like a simple sine wave.

**The phase factor, $e^{ikx}$,** supplies a phase that changes with position. A rotating phasor is a useful representation because the factor is complex.

**Their product, $E_k(x)$,** combines the local detail with the phase progression across the lattice. Both factors depend on the chosen mode; $u_k$ generally changes when we choose a different $k$ or a different band.

## 11. Phase does not mean amplification

For real $k$,

$$
|e^{ika}|=1.
$$

Multiplying by this factor rotates the complex field without changing its magnitude. Thus, at equivalent points,

$$
\boxed{|E_k(x+a)|=|E_k(x)|}.
$$

This does not mean the magnitude is uniform everywhere inside a cell. It means the magnitude repeats from cell to cell for this mode.

When $k$ is complex, the translation factor can also describe growth or decay. Writing $k=k'+ik''$ gives

$$
e^{ika}=e^{ik'a}e^{-k''a}.
$$

Such behaviour appears in evanescent solutions and can also arise in media with loss or gain. The pure phase picture applies to real $k$.

## 12. Close the string into a ring

The circular bead string offers a way to think about accumulated phase.

![Periodic bead string closed into a loop with a wave-like phase guide](../../assets/bloch-waves/bloch-05-periodic-ring.png)

Imagine identifying the ends of a chain containing $N$ cells. After traversing its length $Na$, a Bloch mode has accumulated the factor

$$
E_k(x+Na)=e^{ikNa}E_k(x).
$$

If we impose an ordinary periodic boundary condition,

$$
E_k(x+Na)=E_k(x),
$$

a nonzero mode must satisfy

$$
e^{ikNa}=1.
$$

Equivalently,

$$
\boxed{kNa=2\pi m},\qquad m\in\mathbb{Z}.
$$

Only phase advances that add up to an integer number of full turns fit this boundary condition.

The ring illustrates an additional constraint: matching the field after $N$ cells. Bloch’s theorem itself does not require a closed ring. A physically curved optical structure would also require us to account for its actual geometry.

## 13. Why Bloch’s theorem appears

The underlying reason is the translation symmetry of the wave equation. If the material repeats after a distance $a$, translating a solution by $a$ gives another solution of the same periodic system.

The modes can be chosen so that this translation simply multiplies the field by a factor:

$$
E_k(x+a)=e^{ika}E_k(x).
$$

For real $k$, that factor is a phase. Defining $u_k(x)=E_k(x)e^{-ikx}$ then gives a function that repeats after one lattice period.

This is why the Bloch form follows naturally from a periodic medium. It describes individual modes; a general field may contain a superposition of several modes with different phase advances.

The same relation defines the [Bloch-periodic boundaries used in Meep](https://meep.readthedocs.io/en/latest/Introduction/#boundary-conditions-and-symmetries), connecting this picture directly to electromagnetic simulations.

## 14. The picture to remember

Keep these two relations together:

$$
\boxed{u_k(x+a)=u_k(x)}
$$

and

$$
\boxed{E_k(x+a)=e^{ika}E_k(x)}.
$$

The first describes the periodic factor. The second describes how the complete field changes between equivalent positions in neighbouring cells.

For a real-$k$ Bloch mode, the unit-cell field profile repeats with a constant phase advance $ka$ per cell. That is the connection between the repeating structure and the wave travelling through it.

## 15. Beyond one dimension

In a two- or three-dimensional photonic crystal, the field is a vector and the Bloch form becomes

$$
\boxed{
\mathbf{E}_{\mathbf{k}}(\mathbf{r})
=\mathbf{u}_{\mathbf{k}}(\mathbf{r})
e^{i\mathbf{k}\cdot\mathbf{r}}
},
$$

where the periodic part satisfies

$$
\boxed{
\mathbf{u}_{\mathbf{k}}(\mathbf{r}+\mathbf{R})
=\mathbf{u}_{\mathbf{k}}(\mathbf{r})
}
$$

for any lattice vector $\mathbf{R}$. Translation by that vector gives

$$
\boxed{
\mathbf{E}_{\mathbf{k}}(\mathbf{r}+\mathbf{R})
=e^{i\mathbf{k}\cdot\mathbf{R}}
\mathbf{E}_{\mathbf{k}}(\mathbf{r})
}.
$$

The geometry is richer, but the relationship is familiar: a periodic local pattern together with a phase set by the displacement through the lattice. This is the starting point for exploring photonic band structures, reciprocal lattices, Brillouin zones, and guided resonances.
