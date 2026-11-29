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

Bloch’s theorem can look abstract when we first meet it:

$$
E_k(x)=u_k(x)e^{ikx}.
$$

But the idea behind it is surprisingly intuitive.

A periodic material repeats in space.  
The electromagnetic field inside it responds to that periodicity.  
The local field pattern repeats from one unit cell to the next, while the **phase of the complete wave continues to advance**.

That is the central idea of a Bloch wave.

---

## 1. Start with an ordinary travelling wave

Consider a plane wave travelling in the $x$-direction:

$$
E(x,t)=E_0e^{i(kx-\omega t)}.
$$

Here,

- $E_0$ is the amplitude,
- $k$ is the wavevector,
- $\omega$ is the angular frequency.

In a uniform medium, the spatial dependence is simply

$$
e^{ikx}.
$$

The phase changes continuously as we move along $x$.

> **Convention note:**  
> Some books use $e^{-i(kx-\omega t)}$ instead. In that convention, the signs of the phase factors below reverse. The physics is unchanged as long as the convention is used consistently.

### Illustration 1 — An ordinary travelling wave

**Suggested figure:** a clean sinusoidal wave moving along the $x$-direction.

**Purpose:** establish the familiar reference case before introducing periodicity.

---

## 2. Now make the material periodic

Suppose the medium itself repeats every distance $a$.

For example,

$$
\varepsilon(x+a)=\varepsilon(x).
$$

The distance $a$ is the **lattice period**.

A simple one-dimensional picture might look like alternating material regions:

```text
| n1 | n2 | n1 | n2 | n1 | n2 |
      <--- a --->
```

The important point is not the specific shape of the material.

It is the symmetry:

> If we move by one lattice period $a$, the material looks the same again.

### Illustration 2 — A periodic medium

**Suggested figure:** alternating dielectric regions or repeated unit cells, with one period $a$ marked.

**Caption idea:**  
*The material repeats after every lattice spacing $a$: $\varepsilon(x+a)=\varepsilon(x)$.*

**Why this illustration matters:**  
It makes clear that Bloch’s theorem begins with the **periodicity of the medium**, not with an arbitrary choice to make the wave amplitude periodic.

---

## 3. A simple visual analogy: one repeating unit cell

Imagine that one unit cell is represented by a pearl.

Inside the pearl is a small field pattern.

That field pattern represents the local periodic function $u_k(x)$.

![Single unit cell represented as a pearl with a local field pattern](../../assets/bloch-waves/bloch-01-single-unit-cell.png)

The pearl is not literally a wave.

It represents **one unit cell of the periodic structure**, while the colorful pattern inside represents the local field structure inside that cell.

This distinction will become important later.

---

## 4. Repeat the unit cell

Now place many identical pearls on a string.

![Repeated unit cells represented as identical pearls on a straight string](../../assets/bloch-waves/bloch-02-periodic-cells.png)

The repeated pearls represent the repeated structure of the crystal.

Each unit cell is physically equivalent to the next one.

At this stage, we have captured one part of the problem:

$$
\text{periodic material}
\quad\longrightarrow\quad
\text{repeated unit cells}.
$$

But a Bloch wave contains something more.

The local structure repeats, while the **phase progresses from one cell to the next**.

---

## 5. Bloch’s theorem

For a periodic medium, Bloch’s theorem tells us that the electromagnetic eigenmodes can be written as

$$
\boxed{E_k(x,t)=u_k(x)e^{i(kx-\omega t)}}
$$

where

$$
\boxed{u_k(x+a)=u_k(x)}.
$$

This equation can be read as

$$
\boxed{
\text{Bloch field}
=
\text{periodic local field pattern}
\times
\text{travelling phase}
}
$$

The function $u_k(x)$ contains the detailed field structure inside the unit cell.

The factor

$$
e^{ikx}
$$

contains the phase progression through the crystal.

---

## 6. What exactly repeats?

This is the most important distinction in the whole discussion.

The periodic part satisfies

$$
u_k(x+a)=u_k(x).
$$

So the microscopic field pattern associated with the unit cell repeats after every lattice period.

But the **complete Bloch field does not generally repeat exactly**.

Move one period forward:

$$
E_k(x+a)
=
u_k(x+a)e^{ik(x+a)}.
$$

Using

$$
u_k(x+a)=u_k(x),
$$

we obtain

$$
E_k(x+a)
=
u_k(x)e^{ikx}e^{ika}.
$$

Therefore,

$$
\boxed{E_k(x+a)=e^{ika}E_k(x)}.
$$

This is one of the most useful ways of writing Bloch’s theorem.

It says:

> Move from one point in a unit cell to the equivalent point in the next unit cell.  
> The local structure is the same, but the complete complex field has accumulated a phase $ka$.

---

## 7. A bead-string way to imagine the phase progression

The repeated pearls can now be given a more precise meaning.

- Each pearl represents one unit cell.
- The field pattern inside each pearl represents the same periodic function $u_k$.
- Moving from one pearl to the next adds a phase factor $e^{ika}$.

A loose visual analogy is to let the whole pearl string form a wave:

![A string of repeated unit cells shaped into a larger wave](../../assets/bloch-waves/bloch-03-string-wave-analogy.png)

This picture is useful for building intuition, but it should not be interpreted too literally.

The Bloch phase is a **complex phase progression**. It is not simply a physical displacement of the crystal or a literal sideways shift of the microscopic pattern.

> **Analogy limit:**  
> The large waviness of the string is only a visual device for “phase progression.”  
> A Bloch mode does not require the crystal itself to bend or oscillate in space.

---

## 8. Replace the analogy with the actual unit-cell picture

A more accurate representation is to show several identical unit cells side by side.

Inside each unit cell, the same local field structure appears.

![Repeated unit cells with the same local field pattern and a progressive phase](../../assets/bloch-waves/bloch-04-phase-progressing-cells.png)

The key physics is

$$
u_k(x+a)=u_k(x),
$$

while the complete field changes according to

$$
E_k(x+a)=e^{ika}E_k(x).
$$

### A more precise way to write the field in cell $n$

Let

$$
x=na+\xi,
$$

where

- $n$ labels the unit cell,
- $\xi$ is the local position inside that unit cell.

Then

$$
E_k(na+\xi)
=
u_k(\xi)e^{ik(na+\xi)}.
$$

Rearranging,

$$
E_k(na+\xi)
=
\underbrace{u_k(\xi)e^{ik\xi}}_{\text{same local field structure}}
e^{ikna}.
$$

So equivalent points in neighbouring cells differ by

$$
\boxed{E_{n+1}=E_ne^{ika}}.
$$

This is the cleaner interpretation:

> The local field structure repeats.  
> The complex phase advances by $ka$ per unit cell.

---

## 9. The most useful Bloch-theorem illustration

A very direct way to visualize the theorem is to choose the **same relative point** inside several unit cells.

```text
cell 0          cell 1          cell 2          cell 3
|----•----|     |----•----|     |----•----|     |----•----|
     x              x+a             x+2a             x+3a
```

The material around every dot looks identical because the dots occupy equivalent positions in identical cells.

But the field phases are

$$
E(x),
$$

$$
E(x+a)=E(x)e^{ika},
$$

$$
E(x+2a)=E(x)e^{i2ka},
$$

$$
E(x+3a)=E(x)e^{i3ka}.
$$

### Illustration 5 — Same point, next unit cell

**Recommended figure:** four identical unit cells with the same relative point marked in each cell. Add a small phasor arrow beside each point, rotating by the same phase angle $ka$ from one cell to the next.

For example:

```text
→      ↗      ↑      ↖
```

for some illustrative choice of $ka$.

**Caption idea:**  
*Equivalent points in neighbouring cells see the same periodic structure, while the Bloch field acquires a phase $ka$ per lattice period.*

This should be the **main technical figure** of the article.

---

## 10. Periodic pattern × phase progression

The Bloch form

$$
E_k(x)=u_k(x)e^{ikx}
$$

can also be understood by separating its two ingredients.

### A. Periodic part

$$
u_k(x+a)=u_k(x)
$$

The local pattern repeats:

```text
   /\        /\        /\
__/  \______/  \______/  \__
     |---a---|
```

### B. Phase factor

$$
e^{ikx}
$$

The phase changes continuously with position.

Because this is a complex quantity, a rotating phasor is often more accurate than trying to draw it as an ordinary real-valued sine wave.

### C. Product

$$
E_k(x)=u_k(x)e^{ikx}.
$$

The resulting field has a repeating microscopic structure, but with a phase that progresses through the crystal.

### Illustration 6 — The decomposition

A useful three-panel figure would show

$$
\boxed{u_k(x)}
\times
\boxed{e^{ikx}}
=
\boxed{E_k(x)}.
$$

**Caption idea:**  
*A Bloch mode combines a periodic microscopic field pattern with a continuously evolving phase.*

---

## 11. Phase does not mean amplification

For an ordinary propagating Bloch mode with real $k$,

$$
|e^{ika}|=1.
$$

So moving by one lattice period changes the **phase**, not the magnitude of the phase factor.

Therefore, at equivalent points,

$$
|E_k(x+a)|=|E_k(x)|.
$$

> **Simple takeaway:**  
> For real $k$, the factor $e^{ika}$ rotates the complex phase. It does not amplify the field.

This statement has limits. In situations involving evanescent modes, loss, gain, or complex band structures, $k$ can become complex. Then the field may also decay or grow from cell to cell.

For this introductory picture, however, taking $k$ to be real is the cleanest starting point.

---

## 12. What about the circular bead illustration?

We can also close the string of periodic cells into a ring.

![Periodic bead string closed into a loop with a wave-like phase guide](../../assets/bloch-waves/bloch-05-periodic-ring.png)

This is a useful **thought experiment**, but it introduces an extra idea beyond Bloch’s theorem itself.

Suppose there are $N$ unit cells around the ring.

After going around the whole structure,

$$
E(x+Na)=e^{ikNa}E(x).
$$

If we additionally impose a periodic boundary condition so that the field must match itself after one full turn,

$$
E(x+Na)=E(x),
$$

then

$$
e^{ikNa}=1.
$$

Therefore,

$$
kNa=2\pi m,
$$

where $m$ is an integer.

This means that only certain phase progressions fit perfectly around the ring.

> **Analogy limit:**  
> Closing the structure into a circle is **not Bloch’s theorem itself**.  
> It adds a periodic boundary condition on top of the Bloch description.

This makes the circular illustration a useful extension after the main concept has already been established.

---

## 13. Why Bloch’s theorem appears at all

The deeper reason is symmetry.

The material satisfies

$$
\varepsilon(x+a)=\varepsilon(x).
$$

So the equations governing the field are unchanged when we translate the system by one lattice period.

The electromagnetic modes must reflect that translational symmetry.

Bloch’s theorem tells us exactly how:

$$
\boxed{E_k(x+a)=e^{ika}E_k(x)}.
$$

The field is not required to be identical after one unit cell.

It is required to reproduce itself **up to a phase factor**.

That is the central idea.

---

## 14. The simplest picture to remember

If you remember only one idea, let it be this:

$$
\boxed{
\text{same unit cell}
\quad+\quad
\text{same local field structure}
\quad+\quad
\text{constant phase advance}
}
$$

or mathematically,

$$
\boxed{
u_k(x+a)=u_k(x)
}
$$

together with

$$
\boxed{
E_k(x+a)=e^{ika}E_k(x)
}.
$$

A Bloch wave is therefore not simply “a periodic wave.”

It is a wave whose **microscopic structure follows the periodicity of the crystal**, while its **complex phase progresses through the lattice**.

---

## 15. Where this simple picture stops

This post deliberately uses a one-dimensional picture to build intuition.

Real photonic crystals may be two- or three-dimensional, and the Bloch form becomes

$$
\mathbf{E}_{\mathbf{k}}(\mathbf{r})
=
\mathbf{u}_{\mathbf{k}}(\mathbf{r})
e^{i\mathbf{k}\cdot\mathbf{r}},
$$

with

$$
\mathbf{u}_{\mathbf{k}}(\mathbf{r}+\mathbf{R})
=
\mathbf{u}_{\mathbf{k}}(\mathbf{r}),
$$

where $\mathbf{R}$ is any lattice vector.

The idea, however, remains exactly the same:

$$
\boxed{
\text{periodic local structure}
\times
\text{phase progression}
}.
$$

That simple idea is the starting point for understanding photonic-crystal band structures, reciprocal lattices, Brillouin zones, guided resonances, and many other concepts in photonics.

---

## Visual staging plan

For the final published version, the figures can be placed in this order:

1. **Travelling wave** — establish the reference case.
2. **Periodic material / repeated unit cell** — show where the theorem comes from physically.
3. **Single pearl with a local field pattern** — introduce the visual analogy.
4. **Repeated pearls on a straight string** — represent periodic unit cells.
5. **Pearl string shaped like a wave** — build intuition for local repetition + global phase progression. Clearly mark this as an analogy.
6. **Repeated rectangular unit cells with local field patterns** — transition from analogy to the real mathematical picture.
7. **Same point in neighbouring cells + phasor arrows** — main Bloch theorem figure:
   $$
   E(x+a)=e^{ika}E(x).
   $$
8. **Three-panel decomposition**
   $$
   u_k(x)\times e^{ikx}=E_k(x).
   $$
9. **Circular bead string** — optional extension explaining accumulated phase and periodic boundary conditions.

---

## Core message of the post

> A periodic material does not force the electromagnetic field to repeat exactly from one unit cell to the next.
>
> Instead, Bloch’s theorem says that the **local field structure repeats**, while the **complete field acquires a constant phase from cell to cell**:
>
> $$
> \boxed{E_k(x+a)=e^{ika}E_k(x)}.
> $$

That is the first-principles picture of a Bloch wave.
