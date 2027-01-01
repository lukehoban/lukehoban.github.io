---
title: "A Fast Path to Modern Physics"
date: 2023-08-18T13:44:49-07:00
description: "A path from Newtonian mechanics to relativity, electromagnetism, and gravity."
tags: ["physics", "relativity", "electromagnetism"]
draft: false
math: true
markup: "mmark"
---

One of my favorite physics books is [Einstein Gravity in a Nutshell](https://press.princeton.edu/books/hardcover/9780691145587/einstein-gravity-in-a-nutshell) by Anthony Zee.  A subplot of the book that is spread over several sections is a line of thinking that discovers a wide range of physics from a simple starting point, guided by a couple of simple intuitions:
1. Could what we know be seen as a low velocity approximation of something more general?
2. If new symmetries show up in the new, more general form, take them seriously and see what happens!

I've never seen this approach used in other physics books or papers, and it doesn't line up with the historical order of discoveries, but it's pedagogically intriguing.  So in this post, I attempt to recreate it, filling in some details and extending it to a few additional "discoveries" motivated by the same line of thinking.

We'll imagine ourselves as physicists from the 1700s who know Newtonian mechanics and look for a path by which we could have plausibly discovered much of 19th- and 20th-century physics, mostly just by recognizing the structure of various equations as possible low-velocity approximations of other more structured forms, and then taking seriously the symmetries we discover in those new forms.  In the prologue, we'll just reformulate $F=ma$ in a way well known in the 1700s. Then we'll make some more educated guesses to discover the rest of this physics.

Along the way, we'll "discover" all of the following:
* The speed of light
* Lorentz covariance
* $E = mc^2$
* Electromagnetic vector potential
* Lorentz force law
* Gauge invariance
* Maxwell's equations
* Dynamic spacetime metric
* Curved spacetime
* Geodesic equation
* Curvature tensor
* Einstein-Hilbert Action
* Einstein Field Equations
* Fermat's principle
* Superposition
* Euler's formula
* Stationary action
* Path integral
* Planck's constant
* De Broglie wavelength
* Born rule
* Quantum mechanics

Let's dig in!

## Part 0: Prologue

## Start with Newton's 2nd Law

Let's start with the one physics equation that every high school student knows - Newton's 2nd law, known since at least 1687:

$$F = ma$$

We can make this a little more explicit in a few steps. First, this is an equation about the force, mass and acceleration of an object at a point in space and time.

$$F(x(t)) = m a(t)$$

It also applies in three dimensions as a vector equation.

$$\vec{F}(\vec{x}(t)) = m\vec{a}(t)$$

And the acceleration $\vec{a}(t)$ is the second derivative of the path of the body $\vec{x}(t)$.

$$\vec{F}(\vec{x}(t)) = m\frac{d^2 \vec{x}(t)}{dt^2}$$

This equation is true for *any* force $\vec{F}(x)$, but for the purposes of this post, we'll focus on a specific class of forces called [conservative forces](https://en.wikipedia.org/wiki/Conservative_force). These are forces that depend only on the position of the object, and in a particularly simple way: instead of specifying a vector (three numbers) at every point, we can specify a single number called the potential $V$ at every point, and express the force as the negative gradient of the potential $\vec{F}(x) = - \vec{\nabla} V(\vec{x}(t))$.  With this, we can give our $F=ma$ equation in terms of the potential $V$ as:

$$ - \vec{\nabla} V(\vec{x}(t)) = m\frac{d^2 \vec{x}(t)}{dt^2}$$

Or, in the final form we'll use:

$$ 0 = m\frac{d^2 \vec{x}(t)}{dt^2} + \vec{\nabla} V(\vec{x}(t))$$

This expresses that the force of a conservative potential is equal to the mass times the acceleration of a particle.

If we take the dot product of this with the velocity $\frac{d\vec{x}}{dt}$, the right side becomes a total derivative:

$$ 0 = \frac{d}{dt}\left[\frac{m}{2} \left(\frac{d\vec{x}}{dt}\right)^2 + V(\vec{x}(t))\right] $$

So the quantity in brackets never changes as the object moves.  This is the *energy*, made up of a kinetic part from the motion and a potential part $V$ from the position.

### Least Action Principle

We can express this same statement that $F=ma$ in a quite different form that happens to generalize well.  That form is known as the Principle of Least Action, and was known in the mid-1700s by Euler and Maupertuis.

We just saw that the *sum* of the kinetic and potential energy never changes.  What if we instead take their *difference*, and add it up along the whole path?  We'll try it, and show that it does indeed imply that $F = ma$ for a conservative force $F$.

Let $S[x(t)]$ be the *action* associated with a given function $x(t)$.  It is a single number for each function, or a *functional*.

$$ S[x(t)] = \int dt \left[\frac{m}{2} \left(\frac{dx}{dt}\right)^2 - V(x(t)) \right] $$

The principle of least action says that the path $x(t)$ followed by the object will be the one for which $S[x(t)]$ is a minimum.  We know that one way to find the minimum is to take the derivative and set it to zero (strictly, this finds any path where $S$ is *stationary*, and that's all we'll need; we'll discover why in Part 4).  In this case "take the derivative" means "vary the functional with respect to small changes to the path $x(t)$".  We take a path $x(t)$ between a start and end point, and vary it slightly, holding both ends fixed.  This is expressed as:

$$ 0 = \delta S[x(t)] $$

Let's quickly show that this statement is equivalent for the action $S[x(t)]$ we defined above.

$$ 0 = \delta \int dt \left[\frac{m}{2} \left(\frac{dx}{dt}\right)^2 - V(x(t)) \right] $$
$$ 0 = \int dt \left[m \frac{dx}{dt} \frac{\delta dx}{dt} - \frac{dV(x(t))}{d\vec{x}}\delta x \right] $$
$$ 0 = \int dt \left[m \frac{dx}{dt} \frac{d \delta x}{dt} - \vec{\nabla} V(x(t)) \delta x \right] $$

Then partial integration on the first term:

$$ 0 = \int dt \left[\frac{d}{dt}\left[m\frac{dx}{dt}\delta x \right] - m\frac{d^2 \vec{x}(t)}{dt^2} \delta x - \vec{\nabla} V(x(t)) \delta x \right] $$

The first term is a total derivative, so it is equal to the difference in the inner square bracket term between the endpoints of the integration.  But because our $\delta x(t)$ is $0$ at the two ends, this is zero.  So we are left with:

$$ 0 = \int dt \left[ m\frac{d^2 \vec{x}(t)}{dt^2}  \delta x + \vec{\nabla} V(x(t)) \delta x \right] $$
$$ 0 = \int dt \left[ m\frac{d^2 \vec{x}(t)}{dt^2} + \vec{\nabla} V(x(t)) \right] \delta x  $$

This must be $0$ for any variation $\delta x(t)$, so that the term inside the integrand itself must be $0$.

$$ 0 =  m\frac{d^2 \vec{x}(t)}{dt^2} + \vec{\nabla} V(x(t)) $$

This is the same as $F = ma$ as we established in the first section.

Note that in the Prologue we haven't introduced anything more to our physics than $F = ma$, we've just reformulated how we express it in a way that was well known in the 1700s.

## Part 1: To Special Relativity

As a reminder, the action we have for Newtonian mechanics is:

$$ S[x(t)] = \int dt \left[\frac{m}{2} \left(\frac{dx}{dt}\right)^2 - V(x(t)) \right] $$

We can try doing something that isn't quite "legal" calculus, but helps highlight how $dx$ and $dt$ are treated differently in this equation:

$$ S[x(t)] = \int \left[\frac{m \left(dx\right)^2}{2 dt} - V(x(t)) dt \right] $$

We see that we have a square of distance divided by the time. Let's try to express this more evenly.

An identity we can use is that:

$$ \sqrt{a^2 - b^2} \approx a - \frac{b^2}{2a} - \ldots $$

When  $b \ll a$, we can ignore the $\ldots$.

$$ \left(a - \frac{b^2}{2a}\right)\left(a - \frac{b^2}{2a}\right) = a^2 - b^2 + \frac{b^4}{4a^2}$$

So this is correct up to fourth order in the small $b$.

So for $b \ll a$ we have $\frac{b^2}{2a} \approx a - \sqrt{a^2-b^2}$.

We can use this to rewrite the first term in our action above.  It is almost the case that we could set $b=dx$ and $a=dt$.  However, we can't add distance and time, so we can't use this formula which assumes a and b have the same units.  Instead, we can introduce a constant $c$ into our original action arbitrarily, with units of velocity.

$$ S[x(t)] = \int \left[m c \left[\frac{ \left(dx\right)^2}{2 (c dt)}\right] - V(x(t)) dt \right] $$

This $c$ is so far an entirely arbitrary constant, but if we select it to be a very large velocity, larger than any velocity at which we have tested $F=ma$ in practice, then it will be the case that $ \frac{dx}{dt} \ll c $ or $ dx \ll  c dt $.

We can now choose $b = dx$ and $a = cdt$, and then we have that $b \ll a$ because $dx \ll cdt$ or $\frac{dx}{dt} \ll c$.  We then have:

$$ S[x(t)] = \int \left[m c \left[ cdt -  \sqrt{c^2dt^2 - dx^2}  \right] - V(x(t)) dt \right] $$

$$ S[x(t)] = \int m c^2 dt - \int mc \sqrt{c^2dt^2 - dx^2} - \int V dt $$

$$ S[x(t)] =  m c^2 \int dt - mc \int  \sqrt{c^2dt^2 - dx^2} - \int V dt $$

The first term is just a constant, varying $x(t)$ will not change it so we can ignore it.  But we'll see shortly that this is very suggestive (you might be able to guess already from the constant value!).

So our action is:

$$ S[x(t)] =  - mc \int  \sqrt{c^2dt^2 - dx^2} - \int V dt $$

As long as we pick $c$ much larger than all velocities we have tested, this should produce the same predictions for the path $x(t)$ of an object as were predicted by $F=ma$.

### Taking this Seriously

We can invert the logic so far to posit that potentially the *real* action for mechanics is $ S =  - mc \int  \sqrt{c^2dt^2 - dx^2} - \int V dt $ and that the earlier $ S = \int dt \left[\frac{m}{2} \left(\frac{dx}{dt}\right)^2 - V(x(t)) \right] $ is actually just a low-velocity approximation.  When $\frac{dx}{dt}$ is *small* (relative to $c$), these make the same predictions.  But when velocities get closer to $c$ these produce different predictions about the path that bodies will take within the same potential $V$.

This is the first major *educated guess* we will make about physics - that the new action is correct and the earlier action is the approximation, instead of the opposite.

### Speed of Light

But if this is the real action, instead of just an approximation, it has some additional requirements.  To keep the first term real, we must have:

$$ c^2 dt^2 - dx^2 >= 0 $$
$$ \left|\frac{dx}{dt}\right| <= c $$

That is, this equation requires that there is an absolute maximum velocity $c$ that is allowed for any body.  We don't yet know what value it has, but we know there must be a maximum, and by testing how objects move at large velocities, we can do experiments to discover what value it must have.

**We've discovered the speed of light!**  (Though we haven't yet shown that light attains this fastest possible speed).

### Mass-energy equivalence $E = mc^2$

We saw a constant term $mc^2$ that appeared in the derivation of the action.  If we take our new action as being the true one, then expanding it at low velocity gives us:

$$ S[x(t)] = \int dt \left[-mc^2 + \frac{m}{2} \left(\frac{dx}{dt}\right)^2 - V(x(t)) + \ldots \right] $$

This is the action we started with, plus small corrections, plus a large constant $-mc^2$.  This constant doesn't affect the dynamics because it doesn't change while varying the action for a given mass $m$.  But notice that it sits right next to $-V$, with the same sign, and we know from the Prologue that a $-V$ in the action goes along with a $+V$ in the energy.  We could think of it as being an additional component of the potential, $V + mc^2$, giving us an additional $mc^2$ of energy even when the object is just sitting still.  We can't observe this from the motion, but it is very suggestive.  So let's make another educated guess: there really is this fixed large amount of energy associated with a mass, and if there were a way to convert this mass into energy, we might be able to observe this (which quantum mechanics, the physics of the atom, and ultimately the atomic bomb did indeed discover was possible).

**We've discovered one of the most famous equations in physics - that there is $E=mc^2$ rest energy associated with a mass $m$.**

### Lorentz Covariance

If we ignore the potential term and focus only on the kinematics, we have:

$$ S =  - mc \int  \sqrt{c^2dt^2 - dx^2} $$

Let's introduce a new differential quantity $ds$:

$$ ds^2 = c^2dt^2-dx^2 $$

So that:

$$ S =  - mc \int ds $$

This is a notion of "distance" in both space and time.  It is similar to $dx$ which measures the distance in 3 spatial dimensions, but negated, and combined with $dt$ which measures distance in a single time dimension.

Expressing the action in this form makes it perhaps feel more clear why this is a "simpler" way to formulate mechanics.  The action is simply the "distance" along the curve in spacetime, multiplied by $-mc$.

This can also be written in another form that puts $dt$ and $dx$ even more clearly on equal footing.  Let $\mu=0,1,2,3$ and $dx^{\mu}=(cdt,dx_1,dx_2,dx_3)$.  Then we can write $S$ in a third form as:

$$ S =  - mc \int \sqrt{\eta_{\mu\nu}dx^{\mu}dx^{\nu}} $$

Where there is an implicit sum over repeated indices ($\mu$ and $\nu$):

$$ \eta_{\mu\nu} = \begin{pmatrix} 1 & 0 & 0 & 0 \cr 0 & -1 & 0 & 0 \cr 0 & 0 & -1 & 0 \cr 0 & 0 & 0 & -1 \end{pmatrix} $$

Our "vectors" are now 4D spacetime vectors with Greek indices, and the metric for computing the length of a vector is $\eta_{\mu\nu}$.

There may be a class of transformations $x^\mu \rightarrow x^{\prime\mu}$ which keep $S$ the same.  Such a transformation would be a symmetry of physics implied by this equation, since it would not affect the solutions to the least action equations.

There are several transformations that were symmetries of $\vec{F}=m\vec{a}$ (when there is no potential) that we can try.  We can translate in either space or time, $x^{\prime\mu} = x^\mu + (cT,0,0,0) $ or $ x^{\prime\mu} = x^\mu + (0,0,0,Z) $.  In both cases, $dx^\mu$ is unchanged, and so $S$ is unchanged.  We can also rotate in space:

$$ x^{\prime\mu} = \left(\begin{matrix} 1 & 0 & 0 & 0 \cr 0 & 1 & 0 & 0 \cr 0 & 0 & \cos \theta & \sin \theta \cr 0 & 0 & -\sin \theta & \cos \theta \end{matrix}\right) x^\nu $$

If you multiply this out, you can see that it leaves $S$ unchanged as well.  (Note that this is a symmetry of $\vec{F}=m\vec{a}$ because that is an equation written in terms of vectors, which implies both $F$ and $a$ rotate in the same way as vectors).

More generally we can see from quick inspection of the action that, for $dx^{\prime\mu} = \Lambda^\mu_\nu dx^\nu$, this will be a symmetry for any $\Lambda^\mu_\nu$ such that:

$$ \eta_{\mu\rho} \Lambda^\mu_\nu \Lambda^\rho_\gamma = \eta_{\nu\gamma}  $$

These transformations $\Lambda^\mu_\nu$ are called Lorentz transformations. As well as the rotations which were symmetries of $\vec{F}=m\vec{a}$, there is another class of symmetries allowed called *boosts*.  To find them, let's try mixing time and one direction of space, just like a rotation mixes two directions of space:

$$ c dt^\prime = A c dt + B dx, \quad dx^\prime = B c dt + A dx $$

Multiplying this out, $c^2dt^{\prime 2} - dx^{\prime 2} = (A^2 - B^2)(c^2dt^2 - dx^2)$, so this is a symmetry as long as $A^2 - B^2 = 1$.  What does it mean physically?  Something at rest in the new coordinates has $dx^\prime = 0$, which in the old coordinates is moving at velocity $v = \frac{dx}{dt} = -c\frac{B}{A}$.  Solving for $A$ and $B$ in terms of $v$, with $\beta=\frac{v}{c}$, and choosing the signs that change nothing when $v=0$, gives $A = \gamma = \frac{1}{\sqrt{1-\beta^2}}$ and $B = -\gamma\beta$:

$$ x^{\prime\mu} = \begin{pmatrix} \gamma & -\gamma\beta & 0 & 0 \cr -\gamma\beta & \gamma & 0 & 0 \cr 0 & 0 & 1 & 0 \cr 0 & 0 & 0 & 1 \end{pmatrix} x^\nu $$

These "rotate" between a spatial dimension and the time dimension, boosting our speed by $v$.  This is not the same additive velocity transformation of Newtonian/Galilean physics.  Dividing the two equations, something that was moving at velocity $u$ is now moving at:

$$ u^\prime = \frac{dx^\prime}{dt^\prime} = \frac{u - v}{1 - \frac{uv}{c^2}} $$

At low velocities this is just $u - v$, as we'd expect.  But try $u = c$ and we get $u^\prime = c$, no matter what $v$ is.  The maximum velocity is the same for everyone!

The rules for boosting into relative motion, and the symmetry of the physics representing this, are now expressed by this transformation matrix in the spacetime vector space.

**We have discovered Lorentz covariance of our physics**.  There are new symmetries to our physics, and the previous Galilean symmetries are only an approximation.

## Part 2: To Electromagnetism

We discovered the Lorentz symmetry of the kinematic term in our action, but that symmetry does not appear to apply to the dynamical term of our action which includes the potential $V$.

$$ S =  - mc \int\sqrt{\eta_{\mu\nu}dx^{\mu}dx^{\nu}} - \int V dt $$

There's no way to make $Vdt$ into a Lorentz covariant quantity if $V$ is a scalar quantity, since boosts would mix the $dt$ component with a $dx$ component.

### (Electromagnetic) vector potential

But what if the symmetry we found is a symmetry of *all* of physics, not just of this one term?  That's our next educated guess, and it means we should treat the above action as only a low velocity approximation again.

The simplest way we can do that is to guess that $V$ is just one component of a new vector $A^\mu=(\frac{V}{c}, A_1, A_2, A_3)$, so that:

$$ \int \eta_{\mu\nu}A^\mu dx^\nu =  \int \left[Vdt - \vec{A}\vec{dx}\right] \approx \int V dt  $$

Where the last approximate equality is because $\vec{dx} \ll c dt$ for normal speeds, so that the first term dominates (as long as the components of $A^\mu$ are of similar size).  For speeds closer to the speed of light, or vector potentials $A_\mu$ dominated by their spatial terms, we might see different physics, but for the low velocity approximation results will match the scalar potential we started with from Newton.

This leads to a full action:

$$ S =  - mc \int\sqrt{\eta_{\mu\nu}dx^{\mu}dx^{\nu}} - \int \eta_{\mu\nu}A^\mu dx^\nu $$

We'll introduce the lowering notation of moving Greek indices downstairs to indicate multiplication by a factor of $\eta_{\mu\nu}$, so that $A_\nu = \eta_{\mu\nu}A^\mu = (\frac{V}{c}, -A_1, -A_2, -A_3)$.  Doing it twice gets us back where we started, so we can raise indices in just the same way.  This can be used in both terms above to simplify their notation:

$$ S =  - mc \int\sqrt{dx_{\mu}dx^{\mu}} - \int A_\mu dx^\mu $$

This is manifestly Lorentz invariant - $A^\mu$ and $dx^\mu$ are both Lorentz vectors, and the inner product of vectors produces Lorentz scalar values that are unchanged by Lorentz transformations, so that the value of $S$ is the same in any Lorentz frame of reference.  It's notable that the additional symmetry of Lorentz invariance of the action puts significant constraints on the shape and structure of this equation.

### Equations of Motion in the Vector Potential

Let's apply $\delta S = 0$ to discover the equations of motion for this new action incorporating the vector potential.

$$ 0 = \delta S$$

$$ 0 = \delta \left[ - mc \int\sqrt{\eta_{\mu\nu}dx^{\mu}dx^{\nu}} - \int A_\mu(x(t)) dx^\mu \right]$$

Writing $\partial_\mu$ for $\frac{\partial}{\partial x^\mu}$, and then integrating the last term by parts:

$$ 0 = - mc \int \delta \left[ \sqrt{\eta_{\mu\nu}dx^{\mu}dx^{\nu}} \right] - \int \left[ \partial_\mu A_\nu(x(t)) \delta x^\mu dx^\nu + A_\mu(x(t)) d\delta x^\mu\right] $$

$$ 0 = - mc \int \delta \left[ \sqrt{\eta_{\mu\nu}dx^{\mu}dx^{\nu}} \right] - \int \left[ \partial_\mu A_\nu(x(t)) \delta x^\mu dx^\nu - \partial_\nu A_\mu(x(t)) \delta x^\mu dx^\nu \right] $$

For the first term, it helps to measure progress along the path using the length of the path itself.  We'll define $d\tau$ by $ds = c d\tau$.  For an object at rest $d\tau = dt$, so we can think of $\tau$ as the time on a clock carried along with the object, its *proper time*.  Then varying the square root, and integrating by parts with fixed endpoints as before:

$$ - mc \int \delta \left[ \sqrt{dx_{\mu}dx^{\mu}} \right] = - mc \int \frac{dx_\mu}{ds} d\delta x^\mu $$
$$ = - m \int \frac{dx_\mu}{d\tau} d\delta x^\mu = \int d\tau \left[ m \frac{d^2x_\mu}{d\tau^2} \right] \delta x^\mu $$

We'll introduce $F_{\mu\nu}(x(t)) =  \partial_\mu A_\nu(x(t)) - \partial_\nu A_\mu(x(t)) $ so that we have:

$$ 0 = \int  d\tau \left[ m \frac{d^2x^{\mu}}{d\tau^2} - F^\mu_\nu \frac{dx^\nu}{d\tau}\right] \delta x_\mu $$

Or, since $ \delta x^\mu $ is arbitrary:

$$ 0 =  m \frac{d^2x^{\mu}}{d\tau^2} - F^\mu_\nu \frac{dx^\nu}{d\tau} $$

$$  m \frac{d^2x^{\mu}}{d\tau^2} = F^\mu_\nu \frac{dx^\nu}{d\tau} $$

This looks a lot like $ma = F$ that we started with!  But the structure of the action requires the force to be proportional to the velocity $\frac{dx^\nu}{d\tau}$, and proportional to the *tensor* $F_{\mu\nu}$ (like a vector, but with more than one index that transforms) derived from the derivative of the vector potential $A_\mu$.

### Lorentz Force Law

We know that $F_{\mu\nu}$  must be antisymmetric ($F_{\mu\nu} = - F_{\nu\mu}$) from its definition.   That means there are only six unique values, and we can name them as follows (choosing the signs and factors of $c$ to keep what comes next simple):

$$F_{\mu\nu} = \begin{pmatrix} 0 & E_1 / c & E_2 / c & E_3 / c \cr - E_1 / c & 0 & -B_3 & B_2 \cr - E_2 / c & B_3 & 0 & - B_1 \cr - E_3 / c & -B_2& B_1& 0 \end{pmatrix} $$

This introduces two vectors $\vec{E} = (E_1,E_2,E_3)$ and  $\vec{B} = (B_1,B_2,B_3)$ that together define $F_{\mu\nu}$ (and vice versa).

We can expand out our equations of motion in terms of $\vec{E}$ and $\vec{B}$ instead to see what they say in a more familiar notation.

At low velocity $d\tau\approx dt$, so for $\mu = 1$ (where raising the index flips the sign) we have:

$$ m \frac{d^2x^1(t)}{dt^2} = E_1 + B_3 \frac{dx^2}{dt} - B_2 \frac{dx^3}{dt}$$

Or, generalizing to $\mu = 1,2,3$ we have:

$$ m \frac{d^2\vec{x}(t)}{dt^2} = \vec{E} + \frac{d\vec{x}}{dt}  \times \vec{B} $$

If $V$ is the only part of $A^\mu$, and it isn't changing, then $\vec{E} = -\vec{\nabla}V$ and $\vec{B} = 0$, which is exactly the force we started with.  But now there can also be a second kind of force, which depends on velocity.

**We have discovered the Lorentz Force Law.**

We can of course measure and observe the two three-dimensional vector fields $\vec{E}$ and $\vec{B}$ as the electric and magnetic fields.  These are just the components of the much more symmetrical $F_{\mu\nu}$ which itself is formed from derivatives of the vector potential $A_\mu$.  Given $A_\mu$, we know all the rest.  The unique structure of the electromagnetic fields and their force on an object follows entirely from our one guess about how to promote $V$ to a Lorentz vector.  So we didn't have to "guess" this form; the simple assumption that we should take Lorentz invariance seriously while incorporating a vector potential into the equations required us to have the form of the Lorentz force law.

### Gauge Invariance

We have introduced a vector potential $A_\mu$, but we have so far not said anything about the form it must take, or the dynamics of the $A_\mu$ field itself (how it evolves from a given state).  We have only spoken to the impact it has on other objects.

We can observe an interesting fact about $A_\mu$.  If we change our $A_\mu$ to $A^\prime_\mu = A_\mu + \partial_\mu\Lambda$ then the term $\int A_\mu dx^\mu$ changes by the following:

$$ \int \partial_\mu\Lambda(x) dx^\mu  = \int d\Lambda(x) $$

This is the difference $\Lambda(x_f)-\Lambda(x_i)$ at the fixed endpoints, so it doesn't affect the equations of motion.

So even though we were able to specify the vector potential $A_\mu$ arbitrarily, it is actually overspecified; any change by $\partial_\mu \Lambda(x)$ for any $\Lambda(x)$ will represent the same physics.

**We have discovered gauge invariance of the vector potential.**

This gauge freedom is similar to how our original potential $V$ has no absolute value: shifting the value by a fixed quantity throughout spacetime results in the same physics (because it doesn't change $\vec{\nabla} V(x)$).  But in this case, we can use a different value of $\Lambda(x)$ at every point in spacetime, making the gauge invariance extremely flexible.

### Maxwell's Action

As we've done several times before in this path to modern physics, let's take the newly found symmetry/invariance very seriously.  Our educated guess this time: what if gauge invariance of the vector potential is fundamental?

To discover the equations of motion for the vector potential field, we must add a term to the action for the existence of the potential $A_\mu(x)$.  We'll look for the simplest term with three properties:

* It must contain two powers of the time derivative of $A_\mu(x)$.
* It must be gauge invariant.
* It must be a Lorentz scalar to be a term in the action.

The first of these is a guess, but a natural one: two powers of the time derivatives of $A_\mu(x)$ are what gave us accelerations before, when the term $\frac{m}{2} \left(\frac{dx}{dt}\right)^2$ in the point particle action contained two powers of the time derivative of $x$.

We also now expect this term to be gauge invariant.  The simplest gauge invariant quantity we can build from derivatives of $A_\mu(x)$ is the one we stumbled upon earlier:

$$ F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$$

Under a gauge transformation, the value of $F_{\mu\nu}$ is unchanged (it changes by $\partial_\mu \partial_\nu \Lambda - \partial_\nu \partial_\mu \Lambda = 0$), which explains why this value could show up in the equations of motion (and be equivalent to the measurable $\vec{E}$ and $\vec{B}$), even though $A_\mu(x)$ itself isn't measurable.

So if $F_{\mu\nu}$ contains first derivatives, then the square of $F_{\mu\nu}$ will contain second powers of time derivatives.  And since $F$ is a 2-tensor, we can turn it into a Lorentz scalar by contracting both indices.  This field exists over all of spacetime, so the term it adds to the action is (with a conventional factor of $\frac{1}{4}$ in front - that we can introduce by scaling $A$ by a constant factor - and a minus sign so that the squares of time derivatives come in positive, like they do in $\frac{m}{2} \left(\frac{dx}{dt}\right)^2$):

$$ \int d^4x \left(-\frac{1}{4}F_{\mu\nu}(x)F^{\mu\nu}(x)\right) $$

This is the action that specifies all the dynamics of the field $A_\mu(x)$.

The full action for an interacting object and the vector potential field is:

$$ S = - mc \int\sqrt{\eta&#95;{\mu\nu}dx^{\mu}dx^{\nu}} - \int A(x)&#95;\mu dx^\mu - \int d^4x \frac{1}{4}F&#95;{\mu\nu}(x)F^{\mu\nu}(x) $$

The first and second terms involve the object traversing the path $x_\mu(t)$ and the second and third terms involve the vector field $A_\mu(x)$ defined at all points in spacetime.  We have seen how the object behaves within this field.  How does the field behave in response to the object?  (To keep things uncluttered while we work this out, we'll use units where $c=1$.)

### The equations of motion of the vector field

As we've done twice before, we vary the action, but this time we vary it with respect to $A_\mu(x)$ instead of $x_\mu(t)$.

The first term above doesn't include $A_\mu(x)$ so it doesn't contribute.

The third term is:

$$ \delta \int d^4x -\frac{1}{4}F^{\mu\nu}(x)F_{\mu\nu}(x)$$
$$ = \int d^4x -\frac{1}{4}\delta \left(F^{\mu\nu}(x)F_{\mu\nu}(x)\right)$$
$$ = \int d^4x -\frac{1}{4}\left(2F^{\mu\nu}(x)\delta F_{\mu\nu}(x)\right)$$
$$ = \int d^4x -\frac{1}{4}\left(4F^{\mu\nu}(x)\partial_\mu\delta A_\nu(x)\right)$$
$$ = \int d^4x -F^{\mu\nu}(x)\partial_\mu\delta A_\nu(x)$$

And, integrating by parts again:

$$ = \int d^4x \left[\partial_\mu F^{\mu\nu}(x)\right]\delta A_\nu(x)$$

If there were no interaction with any objects, then since this applies for any $\delta A_\nu(x)$, the term inside the $[\ldots]$ must be 0, and the field's dynamics would be:

$$ \partial_\mu F^{\mu\nu} = 0 $$

Let's vary the second term as well though - representing the interaction (and leaving off its minus sign until the end).  We'll write it more precisely in terms of the actual path $X$ of the object, so that we can keep $x$ as a value that ranges over all of spacetime.  To do that we'll use $\delta^{(4)}(x - X)$, which (unlike the $\delta$ for variations) is an infinitely sharp spike at $x = X$ with a total integral of $1$, so that multiplying by it and integrating just picks out the value at $X$.

$$ \delta \int A(X)&#95;\mu dX^\mu $$
$$ = \delta \int \left[  \int d^4x \delta^{(4)}(x - X) A&#95;\mu(x) \right]dX^\mu $$
$$ = \delta \int d^4x \int \delta^{(4)}(x - X) A&#95;\mu(x) dX^\mu $$
$$ = \int d^4x \int \delta^{(4)}(x - X) dX^\mu \delta A(x)&#95;\mu  $$
$$ = \int d^4x J^{\mu}(x) \delta A&#95;\mu(x) $$

For $J^{\mu}(x) = \int \delta^{(4)}(x - X) dX^\mu$ which is a vector field that is non-zero only on the path of the object, and tangent to the path at all points.

So far every object interacts with the field equally strongly, but nothing we've found requires that.  Multiplying the interaction term by a constant $q$, which can be different for each object, keeps both of our symmetries.  Both the force on the object and its $J^\mu$ are then multiplied by the same $q$, and it can even be negative, so that some objects are pushed where others are pulled.  **We've discovered electric charge.**  We'll keep $q=1$ here for simplicity.

So, putting these two pieces together, when the field interacts with an object, we have $0 = \int d^4x \left[\partial_\mu F^{\mu\nu} - J^\nu\right] \delta A_\nu$, and so:

$$ \partial_\mu F^{\mu\nu}(x) = J^\nu(x) $$

### Maxwell's Equations

Doing the integral over time in $J^\mu$ leaves a spike at the current position of the object for $J^0$, and that same spike multiplied by the object's velocity for the others.  So if we name $J^0 = \rho$ (the density of charge) and the other terms $\vec{J}$ (the flow of charge), and use the previous breakdown of $F_{\mu\nu}$ as $\vec{E}$ and $\vec{B}$ then we have a few terms of this equation:

$$ \partial_i F^{i 0} = \partial_i E^i = \vec{\nabla} \cdot \vec{E} = J^0  = \rho$$

Or:

$$ \vec{\nabla} \cdot \vec{E} = \rho $$

**We've discovered one of Maxwell's equations - Gauss's Law.**

And:

$$ \partial_\mu F^{\mu 3} = \partial_0 F^{0 3} + \partial_1 F^{1 3} + \partial_2 F^{2 3} $$
$$ = -\partial_0 E^3 + \partial_1 B^2 - \partial_2 B^1$$

Which if we complete for the other vector indices, generalizes into:

$$ \vec{\nabla} \times \vec{B} - \frac{\partial \vec{E}}{\partial t} = \vec{J}$$

Or:

$$ \vec{\nabla} \times \vec{B} = \frac{\partial \vec{E}}{\partial t} + \vec{J}$$

**We've discovered another of Maxwell's equations - Ampere's Law.**

The other two Maxwell equations are actually even simpler, they are just identities that must be true because $F_{\mu\nu}$ is not just an arbitrary antisymmetric tensor, but is $F_{\mu\nu}(x(t)) =  \partial_\mu A_\nu(x(t)) - \partial_\nu A_\mu(x(t)) $.

Written out, that definition says:

$$ \vec{B} = \vec{\nabla} \times \vec{A}, \quad \vec{E} = -\vec{\nabla} V - \frac{\partial \vec{A}}{\partial t} $$

And since partial derivatives commute, it follows that:

$$ \vec{\nabla} \cdot \vec{B} = 0, \quad \vec{\nabla} \times \vec{E} = -\frac{\partial \vec{B}}{\partial t} $$

**We discovered Maxwell's equations.**

This way of writing the equations of motion also implies current conservation, because $F_{\mu\nu}$ is antisymmetric and partial derivatives commute:

$$ \partial_\mu F^{\mu\nu}(x) = J^\nu(x) $$
$$ \partial_\nu \partial_\mu F^{\mu\nu}(x) = \partial_\nu J^\nu(x) $$
$$ 0 = \partial_\nu J^\nu(x) $$
$$ \partial_\nu J^\nu(x) = 0$$

That is, $\frac{\partial \rho}{\partial t} + \vec{\nabla} \cdot \vec{J} = 0$, so charge can move around but never appear or disappear.  This shows how much information is in these equations of motion.

### Summary of Part 2

By taking Lorentz symmetry seriously, we promoted the potential $V(x)$ to a vector potential $A_\mu(x)$, and discovered that it must interact with objects according to the Lorentz force law.

We then discovered a new symmetry, gauge invariance, in the action of the vector potential, and taking that seriously led us to the simplest action for the vector field $A_\mu(x)$ itself.  Solving the equations of motion for this field, we discovered that its dynamics are those of the Maxwell equations.

As a result, assuming these two symmetries are real, and trying the simplest thing they allow, leads to the discovery of electromagnetism.

There's one loose end from Part 1.  What does the field do in empty space, where $J^\nu=0$?  Writing $F^{\mu\nu}$ in terms of $A^\mu$:

$$ 0 = \partial_\mu F^{\mu\nu} = \partial_\mu\partial^\mu A^\nu - \partial^\nu \left(\partial_\mu A^\mu\right) $$

Let's try the simplest thing we can: a field where only $A_2$ is non-zero, and it only depends on $t$ and $x_1$.  Then $\partial_\mu A^\mu = 0$, and putting $c$ back in, we're left with:

$$ \frac{1}{c^2}\frac{\partial^2 A_2}{\partial t^2} - \frac{\partial^2 A_2}{\partial x_1^2} = 0 $$

What if some shape $f$ slides along at velocity $u$, so that $A_2 = f(x_1 - ut)$?  Plugging this in gives $\left(\frac{u^2}{c^2} - 1\right)f^{\prime\prime} = 0$, so it works for any shape at all, but only if $u = \pm c$.  So the field can carry waves through empty space, all on its own, and they travel at exactly the maximum velocity $c$ we found in Part 1.  One more educated guess: this is what light is!  And that's one we can test, by measuring whether light travels at the same $c$ that limits how fast objects can move.

**We've discovered that light travels at the speed of light!**

## Part 3: To Gravity

We started Part 2 by looking at this action and trying to make the second term Lorentz invariant:

$$ S =  - mc \int\sqrt{\eta_{\mu\nu}dx^{\mu}dx^{\nu}} - \int V dt $$

In Part 2, we did this by promoting $V$ to a Lorentz vector.

Instead of interpreting the potential as a vector potential, there's another way we could have incorporated it into the action, which is to absorb it into the first term, underneath the square root.  Let's try adding some $h$ to the $c^2dt^2$ part, and use the same low velocity approximation as before, with $h$ small as well:

$$ - mc \int \sqrt{(1 + h)c^2dt^2 - dx^2} \approx \int dt \left[ -mc^2 - \frac{mc^2}{2}h + \frac{m}{2}\left(\frac{dx}{dt}\right)^2 \right] $$

The middle term is just what we need if $h = \frac{2V}{mc^2}$.  So we can write the action as:

$$ S =  - mc \int\sqrt{g_{\mu\nu}(x)dx^{\mu}dx^{\nu}} $$

Where:

$$ g_{\mu\nu}(x) = \begin{pmatrix} 1 + \frac{2V(x)}{mc^2}& 0 & 0 & 0 \cr 0 & -1 & 0 & 0 \cr 0 & 0 & -1 & 0 \cr 0 & 0 & 0 & -1 \end{pmatrix} $$

There's a catch though.  If $g_{\mu\nu}$ is going to be a property of spacetime, it can't depend on which object is moving through it, so $V/m$ must be the same for every object.  That's not true of every potential, so here's our educated guess: there is a force for which $V$ is proportional to $m$.  For such a force we can write $V = m\Phi$, and then $m$ cancels out of $F=ma$ to leave $\frac{d^2\vec{x}}{dt^2} = -\vec{\nabla}\Phi$, so everything falls in exactly the same way.  That's easy to test by dropping things, so let's call this one gravity.

Now for a bigger educated guess.  What if we again take this idea very seriously?  What if this $g_{\mu\nu}$ is actually the true metric of spacetime, and $\eta_{\mu\nu}$ is just the low-order limit when this new potential is small?  What if the length of a vector is actually measured by $g_{\mu\nu}$?  Then everywhere we contract Lorentz indices, we must do so with $g_{\mu\nu}$.

This also means that spacetime can be fundamentally curved.  Similar to how the surface of a sphere is a fundamentally curved two-dimensional surface, spacetime itself can be a fundamentally curved four-dimensional surface.  (A varying metric doesn't always mean curvature - even a flat sheet of paper has one if we use polar coordinates.  We'll come back to how to tell the difference.)

###  Curved Spacetime

This introduces a few new concepts.  First, the potential is now the metric itself, and it is a tensor instead of a scalar or vector. Second, the metric which determines "distance" in spacetime is no longer a constant, and no longer the "flat" metric we discovered for special relativity above.  Instead, the metric depends on the potential, and can be different at every point of space.  That means that spacetime can be curved, and curved by the presence of this potential.

**We have discovered curved spacetime!**

Just like with the vector potential where we realized there could have been non-zero terms elsewhere in the vector, but that the time dimension would have been the only term that dominated at low velocity, similarly, here we see that $g_{\mu\nu}(x)$ could actually have non-constant values in every position, but again for the low velocity case, the time-time value will dominate, and the perceived scalar potential will be $V(x) = \frac{mc^2}{2}(g_{0 0}(x) - 1)$.  The only constraint is that only the symmetric part of $g_{\mu\nu}$ will matter because of how it is incorporated into the action, so we constrain our attention to $g_{\mu\nu}(x) = g_{\nu\mu}(x)$, which means 10 independent functions of spacetime.

### Motion of an object in curved spacetime

Whenever we have an action, we know that we can vary it to discover the equations of motion.  Let's try that with our new $S$.

$$ S =  - mc \int\sqrt{g_{\mu\nu}(x)dx^{\mu}dx^{\nu}} $$

Or, for an arbitrary parameter along the curve $x^\mu(\lambda)$:

$$ S =  - mc \int d\lambda \sqrt{g_{\mu\nu}(x)\frac{dx^{\mu}}{d\lambda}\frac{dx^{\nu}}{d\lambda}} $$

Varying it is different from when we had the metric $\eta_{\mu\nu}$ because now the metric depends on the path $x^\mu(t)$ that we are varying.

Varying it, and defining $L = \sqrt{g_{\mu\nu}(x)\frac{dx^{\mu}}{d\lambda}\frac{dx^{\nu}}{d\lambda}}$, we have (dropping an overall constant factor):

$$ 0 =  \delta S $$
$$ = \int \frac{1}{L} \left[ -\frac{\partial g_{\alpha\beta}}{\partial x^\delta}\delta x^\delta \frac{dx^{\alpha}}{d\lambda}\frac{dx^{\beta}}{d\lambda} -2g_{\alpha\beta} \frac{d\delta x^{\alpha}}{d\lambda}\frac{dx^{\beta}}{d\lambda} \right] d\lambda  $$

Now that we've varied the path, we're free to choose $\lambda$ to be the proper time along it, so that $L$ is a constant.  Integrating the second term by parts then gives:

$$ 0 = \int \frac{1}{L} \delta x^\delta \left[ -\frac{\partial g_{\alpha\beta}}{\partial x^\delta} \frac{dx^{\alpha}}{d\lambda}\frac{dx^{\beta}}{d\lambda} + 2\frac{d}{d\lambda}\left(g_{\delta\beta}\frac{dx^{\beta}}{d\lambda}\right) \right] d\lambda  $$

Since this must vanish for any $\delta x^\mu$, the piece inside the square brackets must be $0$.  Using the proper time $\tau$ instead of $\lambda$, and $g^{\mu\nu}$ for the inverse of the matrix $g_{\mu\nu}$, we have:

$$ \frac{1}{2}\frac{\partial g_{\alpha\beta}}{\partial x^\delta} \frac{dx^{\alpha}}{d\tau}\frac{dx^{\beta}}{d\tau} = \frac{d}{d\tau}\left(g_{\delta\beta}\frac{dx^{\beta}}{d\tau}\right)  $$

$$ \frac{1}{2}\frac{\partial g_{\alpha\beta}}{\partial x^\delta} \frac{dx^{\alpha}}{d\tau}\frac{dx^{\beta}}{d\tau} = \frac{\partial g_{\delta\beta}}{\partial x^\alpha} \frac{dx^\alpha}{d\tau}\frac{dx^\beta}{d\tau} + g_{\delta\mu}\frac{d^2 x^\mu}{d\tau^2} $$

$$ \frac{d^2 x^\mu}{d\tau^2} =  g^{\delta\mu} \frac{1}{2}\frac{\partial g_{\alpha\beta}}{\partial x^\delta} \frac{dx^{\alpha}}{d\tau}\frac{dx^{\beta}}{d\tau} - g^{\delta\mu} \frac{\partial g_{\delta\beta}}{\partial x^\alpha} \frac{dx^\alpha}{d\tau}\frac{dx^\beta}{d\tau}  $$

$$ \frac{d^2 x^\mu}{d\tau^2} = \frac{1}{2}g^{\mu\delta} \left(\frac{\partial g_{\alpha\beta}}{\partial x^\delta}  -2 \frac{\partial g_{\delta\beta}}{\partial x^\alpha}    \right) \frac{dx^{\alpha}}{d\tau}\frac{dx^{\beta}}{d\tau} $$

$$ \frac{d^2 x^\mu}{d\tau^2} = \frac{1}{2}g^{\mu\delta} \left(\frac{\partial g_{\alpha\beta}}{\partial x^\delta}  - \frac{\partial g_{\delta\beta}}{\partial x^\alpha} - \frac{\partial g_{\beta\delta}}{\partial x^\alpha}    \right) \frac{dx^{\alpha}}{d\tau}\frac{dx^{\beta}}{d\tau} $$

$$ \frac{d^2 x^\mu}{d\tau^2} = \frac{1}{2}g^{\mu\delta} \left(\frac{\partial g_{\alpha\beta}}{\partial x^\delta}  - \frac{\partial g_{\delta\alpha}}{\partial x^\beta} - \frac{\partial g_{\beta\delta}}{\partial x^\alpha}    \right) \frac{dx^{\alpha}}{d\tau}\frac{dx^{\beta}}{d\tau} $$

$$ \frac{d^2 x^\mu}{d\tau^2} = -\Gamma^\mu_{\alpha\beta} \frac{dx^{\alpha}}{d\tau}\frac{dx^{\beta}}{d\tau} $$

For $ \Gamma^\mu_{\alpha\beta} = \frac{1}{2}g^{\mu\delta} \left(  \frac{\partial g_{\delta\alpha}}{\partial x^\beta} + \frac{\partial g_{\beta\delta}}{\partial x^\alpha} -\frac{\partial g_{\alpha\beta}}{\partial x^\delta}    \right)$, known as the Christoffel symbols.

This is again reminiscent of $m\frac{d^2\vec{x}}{dt^2} = \vec{F}$ for the classical Newtonian scalar potential and $ m \frac{d^2x^{\mu}}{d\tau^2} = F^\mu_\nu \frac{dx^\nu}{d\tau} $ for the electromagnetic vector potential.  Here though, the acceleration is proportional to two factors of the velocity, and the role of the force is played by $ \Gamma^\mu_{\alpha\beta} $, built from derivatives of the metric.

**We have discovered the Geodesic Equations.**

When $g_{\mu\nu} = \eta_{\mu\nu}$, meaning there is no curvature, these equations say there is no acceleration: $\frac{d^2 x^\mu}{d\tau^2} = 0 $.  However, for $g_{\mu\nu}$ which produce non-zero $ \Gamma^\mu_{\alpha\beta} $, objects will accelerate relative to our coordinates.  Note that this is not due to an external force or potential; the potential is actually now just part of the shape of spacetime which causes objects to accelerate as they "fall" within this curved spacetime.

As a quick check, at low velocity only $\frac{dx^0}{d\tau} \approx c$ matters on the right side, and with $g_{0 0} = 1 + \frac{2\Phi}{c^2}$ we get $\Gamma^i_{0 0} \approx \frac{1}{c^2}\frac{\partial \Phi}{\partial x^i}$.  So this is just $\frac{d^2\vec{x}}{dt^2} = -\vec{\nabla}\Phi$, which is $F=ma$ again!

### Curvature

The $ \Gamma^\mu_{\alpha\beta} $ in the Geodesic equation depends on the coordinates we choose, and can be non-zero even in flat spacetime if we choose odd ones.  However, there is a value we can derive from $ \Gamma^\mu_{\alpha\beta}$ that truly is a description of the curvature of the spacetime.

We can find it by looking again at what the Geodesic equation says.  It's a rule for how the velocity $\frac{dx^\mu}{d\tau}$ changes as it is carried along the path.  A natural guess is that the same rule tells us how to carry *any* vector $v^\rho$ a small step $dx^\mu$:

$$ dv^\rho = -\Gamma^\rho_{\mu\sigma} v^\sigma dx^\mu $$

In flat spacetime we can pick coordinates where all the $\Gamma$ are zero, so carrying a vector from one point to another gives the same answer whichever way we go.  Let's see if that's still true in general, by taking a small step $a$ in the $\mu$ direction and then a small step $b$ in the $\nu$ direction, or the same two steps in the opposite order.  Writing $\Gamma_\mu$ for the matrix with entries $\Gamma^\rho_{\mu\sigma}$, the first step changes $v$ to $v - a\Gamma_\mu v$.  For the second step we need to use this new $v$, and also the value of $\Gamma_\nu$ at the new point, which has changed by $a\partial_\mu\Gamma_\nu$.  Most of what we get is the same for both orders, but the $ab$ terms are different:

$$ v_{\nu\mu} - v_{\mu\nu} = ab \left[ \partial_\mu \Gamma_\nu - \partial_\nu \Gamma_\mu + \Gamma_\mu \Gamma_\nu - \Gamma_\nu \Gamma_\mu \right] v $$

Where $v_{\mu\nu}$ is the result of stepping along $\mu$ first.  Writing out the indices of the matrix in the square brackets:

$$ R^{\rho}&#95;{\sigma\mu\nu} = \partial&#95;\mu \Gamma^{\rho}&#95;{\nu\sigma} - \partial&#95;\nu \Gamma^{\rho}&#95;{\mu\sigma} + \Gamma^{\rho}&#95;{\mu\lambda}\Gamma^{\lambda}&#95;{\nu\sigma} - \Gamma^{\rho}&#95;{\nu\lambda}\Gamma^{\lambda}&#95;{\mu\sigma} $$

This compares two vectors at the same point, so whether it is zero doesn't depend on our choice of coordinates.  For flat spacetime it is always zero, and when it isn't, spacetime is really curved.

**We've discovered the Riemann Curvature Tensor.**

That's a lot of indices, so let's look for something simpler that we can build from it.  We can contract the upper index with one of the lower ones:

$$ R_{\mu\nu} = R^{\rho}_{\mu\rho\nu} $$

And then raise an index using $g^{\mu\nu}$, and contract again to form:

$$ R  = R^\mu_\mu $$

These are the Ricci tensor and scalar respectively.  These values are $0$ for flat space(time).

### Dynamics of the metric tensor

Just like we did in Part 2, we can ask whether there are constraints on the structure and dynamics of $g_{\mu\nu}$ beyond it being a symmetric tensor.  Similar to how we couldn't answer that question directly for $A^\mu(x)$ due to its gauge invariance, we similarly can't answer directly in terms of $g_{\mu\nu}(x)$ due to its overspecification of the geometry (many different $g$ define the same structure of the geometry, just with different coordinates).  We need a quantity which is "generally covariant", which means that it doesn't change under changes to the coordinates (as long as the geometry/shape of the space is unchanged).

Once more, our educated guess is to take this invariance seriously, and look for the simplest term satisfying:

* It must contain two derivatives of $g_{\mu\nu}(x)$.
* It must be generally covariant.
* It must be a scalar to be a term in the action.

It turns out we already have a quantity that meets these requirements - the Ricci scalar $R$.  It contains two derivatives of $g_{\mu\nu}(x)$ in every term, because it is built from derivatives of the Christoffel symbol, and products of two of them, and the Christoffel symbol is itself built out of derivatives of the metric.  It is generally covariant because it captures the curvature of the space independent of the coordinates used for the space.  And it is a scalar quantity.

And this is almost the full answer, except that to integrate this over spacetime for the action, we can't just use $d^4 x$ because that changes when we change coordinates (just like $dx dy$ becomes $r dr d\theta$ in polar coordinates).  Instead, we must use $\sqrt{-g} d^4x$ as the integration measure where $g = det(g_{\mu\nu}(x))$ which is negative.  If $dx = J dx^\prime$ for some matrix $J$, then keeping lengths the same means the metric becomes $J^TgJ$, and $\sqrt{-g}$ picks up a factor of $|det(J)|$.  That's exactly the factor we need when changing variables in an integral!  For flat spacetime in our original coordinates,  $\sqrt{-g} = 1$ so this term is not needed, but for general $g_{\mu\nu}$ it is needed to ensure a generally covariant integral.

The result is we can add a term to our action:

$$ S \sim  \int R \sqrt{-g} d^4x $$

**We've discovered the Einstein-Hilbert Action.**

## Einstein Field Equations

We know what to do when we find a new term in our action - we vary it!

We don't know how strong this term is compared to the ones for objects, so we'll include an unknown constant $\kappa$ (with the other factors, and the sign, chosen to keep the result simple):

$$ S_g = -\frac{1}{2 c \kappa} \int R \sqrt{-g} d^4x $$

This one is even more messy than the variation of the vector potential action to get to Maxwell's equations.  But there are only three places that the metric appears in $R \sqrt{-g} = g^{\mu\nu}R_{\mu\nu}\sqrt{-g}$.  Varying $g^{\mu\nu}$ just leaves $R_{\mu\nu}$.  Varying a determinant gives $\delta det(N) = det(N) tr(N^{-1} \delta N)$ for any matrix $N$, where $tr$ is the sum of the diagonal, and since $g^{\mu\nu}$ is the inverse of $g_{\mu\nu}$, that means $\delta \sqrt{-g} = -\frac{1}{2}\sqrt{-g} g_{\mu\nu}\delta g^{\mu\nu}$.  Varying $R_{\mu\nu}$ is the messy one, but if we work through it in full with the product rule, everything collects into a total derivative:

$$ \sqrt{-g} g^{\mu\nu} \delta R_{\mu\nu} = \partial_\rho \left[ \sqrt{-g} \left( g^{\mu\nu} \delta \Gamma^\rho_{\mu\nu} - g^{\mu\rho} \delta \Gamma^\nu_{\mu\nu} \right) \right] $$

As long as we only vary the metric inside some region, this vanishes just like it did back in the Prologue.  So we get the following:

$$ \delta S_g = -\frac{1}{2 c \kappa} \int \left[ R_{\mu\nu} - \frac{1}{2} g_{\mu\nu} R \right] \delta g^{\mu\nu} \sqrt{-g} d^4x $$

The action for objects also depends on the metric, so we have to vary that too.  For the vector potential, we gave the name $J^\mu$ to what we got from varying the action of an object with respect to $A_\mu$.  We'll do the same thing here, and give the name $T_{\mu\nu}$ to what we get from varying the action of objects with respect to $g^{\mu\nu}$:

$$ \delta S_{objects} = \frac{1}{2 c} \int T_{\mu\nu} \delta g^{\mu\nu} \sqrt{-g} d^4x $$

Let's work this out for an object at rest in otherwise flat spacetime.  Its action is $-mc^2 \int \sqrt{g_{0 0}} dt$, and since $g^{0 0}$ goes down when $g_{0 0}$ goes up, varying it gives $\frac{mc^2}{2} \int \delta g^{0 0} dt$.  Comparing the two (with $d^4x = c dt d^3x$), we find that $T_{0 0} = \rho c^2$, where $\rho$ is now the density of mass.  That's the $mc^2$ energy we found in Part 1!  We'll call $T_{\mu\nu}$ the *stress-energy tensor*.

Since the total must vanish for any $\delta g^{\mu\nu}$, we have:

$$ R_{\mu\nu} - \frac{1}{2} g_{\mu\nu} R = \kappa T_{\mu\nu} $$

What is $\kappa$?  Let's go back to low velocities and small, unchanging potentials one last time.  First, if we contract both sides with $g^{\mu\nu}$, we get $R - \frac{4}{2}R = \kappa T$, where $T = g^{\mu\nu}T_{\mu\nu} \approx \rho c^2$.  So $R = -\kappa \rho c^2$, and the time-time part of our equation becomes:

$$ R_{0 0} \approx \kappa \left( \rho c^2 - \frac{1}{2} \rho c^2 \right) = \frac{\kappa}{2} \rho c^2 $$

We can also get $R_{0 0}$ from the definition of the curvature.  Dropping products of small terms and anything that depends on a change in time, and using the $\Gamma^i_{0 0}$ we found earlier:

$$ R_{0 0} \approx \partial_i \Gamma^i_{0 0} \approx \frac{1}{c^2} \nabla^2 \Phi $$

Putting these together, $\nabla^2 \Phi = \frac{\kappa c^4}{2} \rho$.  For a round object of mass $M$, we can integrate this over a sphere of radius $r$ around it, to get $4 \pi r^2 \frac{d\Phi}{dr} = \frac{\kappa c^4}{2} M$.  So another object of mass $m$ feels a force of:

$$ F = - m \frac{d\Phi}{dr} = -\frac{\kappa c^4}{8 \pi} \frac{M m}{r^2} $$

It's proportional to both masses, and falls off as $\frac{1}{r^2}$.  **We've discovered Newton's law of gravity!**  Like $c$, the constant in front is something we have to measure, and since things fall down and not up, $\kappa$ must be positive.  If we name it $G = \frac{\kappa c^4}{8 \pi}$, then $\kappa = \frac{8 \pi G}{c^4}$, and so:

$$ R_{\mu\nu} - \frac{1}{2} g_{\mu\nu} R = \frac{8 \pi G}{c^4} T_{\mu\nu} $$

**We've discovered the Einstein Field Equations.**

## Part 4: To Quantum Mechanics

There's another loose end, and it goes all the way back to the Prologue.  We said that an object follows the path where the action $S$ is a minimum, and then quietly added that all we really need is for $S$ to be *stationary*.  Every step since has relied on that.  But why would nature care about stationary paths?

We don't strictly need an answer.  We showed that $\delta S = 0$ says exactly the same thing as $F=ma$, and there's nothing mysterious about that.  But it's a strange form for a law to take, and we've done well so far by taking the form of our equations seriously.  It turns out that we've already discovered something else that behaves this way.

### Why Light Takes the Quickest Path

In 1662, Fermat showed that you can predict the path of a ray of light, including how it bends when it enters water or glass, by assuming that it takes the path with the least travel time $T$.  Like the action, this is really a statement about stationary paths.  For example, if we vary the point where light bounces off the inside of a curved mirror, it can end up taking the *longest* of the nearby options.

At the end of Part 2, we guessed that light is a wave in the field $A_\mu$.  The equation for those waves, $\partial_\mu F^{\mu\nu} = 0$, only ever contains a single power of $A_\mu$.  So if we have two solutions, their sum is a solution too: waves just add.

So let's imagine a wave spreading out from a source in every direction, and reaching us by every possible route.  (This is close to how Huygens pictured light in 1690, with every point that a wave reaches acting as a new source.)  If the source oscillates like $\cos(\omega t)$, then the wave that took a route with travel time $T$ is what left the source a time $T$ ago.  Ignoring that some routes may contribute more strongly than others, the total is:

$$ \sum_{routes} \cos(\omega (t - T)) $$

If $\omega$ is very large, then even a small change in $T$ moves us from a peak to a trough.  So for most routes, the neighboring routes have slightly different travel times, and they all cancel out.  The exception is near a route where $T$ is stationary.  There, small changes to the route don't change $T$ (to first order), so all of the neighbors arrive in step and add up.

Those are the only routes where we'd see any light!  It doesn't matter whether $T$ is a minimum, only that it's stationary.  The light never had to work out which route was quickest.  It took all of them.

**We've discovered why Fermat's principle is true!**  And we've discovered that rays are only an approximation, which works when $\omega$ is large.

### Summing over Paths

Now we have two laws with the same strange form.  Light follows paths where $T$ is stationary, and objects follow paths where $S$ is stationary.  For light, we know why.

So here's our educated guess: what if it's the same reason?  What if an object also takes *every* path $x(t)$ between its start and end points, each path contributes some amount $w(S)$ that depends on its action, and we add them all up?

$$ \sum_{paths} w(S[x(t)]) $$

**If our guess is right, we've discovered superposition.**  An object doesn't pick one of the possibilities.  They all contribute, and just like waves, their contributions can add up or cancel out.

What could $w(S)$ be?  Let's follow a single path, and split it into two stretches at some point $B$ along the way, with actions $S_1$ and $S_2$.  The first stretch delivers an amount $w(S_1)$ to $B$.  What happens to it next?

For light, we used the fact that waves just add.  That also means that if we double the wave arriving at $B$, we double everything that continues on from there.  Let's guess that the same is true for objects, and that what happens after $B$ depends only on what arrives there, not on how it got there.  If an amount $1$ arriving at $B$ would contribute $w(S_2)$ at the end of the path, then an amount $w(S_1)$ arriving at $B$ must contribute $w(S_1)$ times as much, which is $w(S_1) w(S_2)$.

But we can also look at the path as a whole.  The action is an integral over time, so the actions of the two stretches add, and the path contributes $w(S_1 + S_2)$.  These are two descriptions of the same path, so they must agree:

$$ w(S_1 + S_2) = w(S_1) w(S_2) $$

The only smooth functions that do this (other than zero) are exponentials, so for some constant $\alpha$:

$$ w(S) = e^{\alpha S} $$

### Stationary, not Least

What kind of number is $\alpha$?  The obvious choice is a negative real number, so that the path with the least action contributes the most.  Let's test that on an object attached to a spring, with $V = \frac{k}{2}x^2$, moving for a total time $t_f$.

We'll start from the path that satisfies $F=ma$, and add a wiggle $\epsilon \sin\left(\frac{n \pi t}{t_f}\right)$, which is zero at both ends for any whole number $n$.  The change in $S$ has no term with a single power of $\epsilon$, because the path is stationary.  What's left is:

$$ \Delta S = \int_0^{t_f} dt \left[\frac{m}{2} \left(\frac{d \delta x}{dt}\right)^2 - \frac{k}{2} \delta x^2 \right] = \frac{\epsilon^2 t_f}{4} \left[ \frac{m n^2 \pi^2}{t_f^2} - k \right] $$

For quick wiggles, with large $n$, this is always positive.  But for $n=1$ it's *negative* once $t_f > \pi \sqrt{\frac{m}{k}}$, which is half of the time the spring takes to go back and forth.  So after half an oscillation, the real path isn't the one with the least action!  Some nearby paths have more, and some have less.

That's fatal for a real $\alpha$.  We're adding up every path, so $\epsilon$ can be as large as we like:

* If $\alpha$ is positive, the contribution from quick wiggles grows without limit as $\epsilon$ grows.
* If $\alpha$ is negative, the contribution from the $n=1$ wiggle grows without limit instead.

The same thing happens if $\alpha$ is a complex number with any real part at all.  The only option left is for $\alpha$ to be purely imaginary.

What does an imaginary exponential look like?  Let's split it into its real and imaginary parts, $e^{i\theta} = a(\theta) + i b(\theta)$, and assume that the usual rule for the derivative of an exponential still works:

$$ \frac{d}{d\theta} e^{i\theta} = i e^{i\theta} = -b(\theta) + i a(\theta) $$

So $\frac{da}{d\theta} = -b$ and $\frac{db}{d\theta} = a$, starting from $a = 1$ and $b = 0$ because $e^0 = 1$.  This means that the size never changes:

$$ \frac{d}{d\theta} \left(a^2 + b^2\right) = -2ab + 2ba = 0 $$

So the point $(a, b)$ stays on a circle of radius $1$.  The size of its derivative, $(-b, a)$, is also $1$, so $\theta$ is just the distance it has travelled around the circle, which is the angle.  And the coordinates of a point at angle $\theta$ on that circle are the cosine and sine:

$$ e^{i\theta} = \cos\theta + i \sin\theta $$

**We've discovered Euler's formula!**  (Euler got there first, in 1748.)

So $e^{\alpha S}$ always has size $1$, and only its angle, or *phase*, changes as $S$ does.  That's an oscillation, just like we had for light!  Every path contributes the same amount, but paths cancel with their neighbors, except where $S$ is stationary.  So it's exactly the fact that the principle is about *stationary* action, and not least action, that tells us what kind of sum this has to be.

**If our guess is right, we've discovered why the action is stationary!**

### Planck's Constant

There's one more thing we need.  We can't take the exponential of something with units, and $S$ has units of energy multiplied by time.  So just like when we needed $c$ to compare distance with time, we have to introduce a new constant.  We'll call it $\hbar$, with the same units as $S$, so that $\alpha = \frac{i}{\hbar}$:

$$ \sum_{paths} e^{i S[x(t)] / \hbar} $$

(Picking $-i$ instead would make no difference to anything we can measure.)

**We've discovered the path integral!**

This is a new kind of fact about the world.  Until now, we could have multiplied the whole action by any number and $\delta S = 0$ would have given the same paths.  Now the size of $S$ matters, and $\hbar$ tells us what counts as big.  It also has to be the same $\hbar$ for every object, because objects that interact share a single total action.

When $S$ changes by much more than $\hbar$ between neighboring paths, everything cancels except right around the stationary path, and we're back to $F=ma$.  This is the *classical limit*, and it closes the loop with the Prologue: the law we started from is what's left over when all of the other paths cancel.

So just like we could pick $c$ to be larger than any velocity we'd tested, we can pick $\hbar$ to be smaller than any action we'd tested.  All of our physics so far is the approximation for when $\hbar$ is small.

**We've discovered Planck's constant!**  (Though as with $c$, we don't know its value, and only an experiment can tell us that it isn't zero.)

### Objects are Waves

What would that experiment be?  In the Prologue, we dropped the total derivative term from $\delta S$ because we held both ends of the path fixed.  If we instead move the final endpoint by $\delta x$, still following a stationary path, then that's the only term that's left:

$$ \delta S = m\frac{dx}{dt} \delta x = p \delta x $$

Where $p = m\frac{dx}{dt}$ is the momentum.  So as we move the endpoint, the phase $\frac{S}{\hbar}$ changes by $\frac{p \delta x}{\hbar}$, and it gets back to where it started each time we move by:

$$ \lambda = \frac{2 \pi \hbar}{p} $$

**We've discovered the de Broglie wavelength!**  Every moving object has one, so matter behaves like a wave too, and we didn't need a new guess to find it.  (De Broglie proposed these *matter waves* in 1924.)

So let's send objects, all with the same momentum $p$, at a wall with two narrow slits a distance $d$ apart, and see where they land on a screen a long distance $L$ behind it.  At a distance $y$ from the center of the screen, the paths through the two slits differ in length by about $\frac{d y}{L}$.  Where that's a whole number of wavelengths the two contributions add up, and halfway between those places they cancel.  So we should see stripes, separated by:

$$ \Delta y = \frac{\lambda L}{d} = \frac{2 \pi \hbar L}{p d} $$

Everything here except $\hbar$ is something we can measure with a ruler, a clock and a scale.

To say how many objects land at each place, we need one last guess, because our sum is a complex number and a number of objects isn't.  The action for the field in Part 2 was built from the square of $F_{\mu\nu}$, and so is its energy, which means the brightness of light is proportional to the square of its wave.  Let's guess that the same is true here: the *probability* of finding the object somewhere is proportional to $\left|\sum e^{iS/\hbar}\right|^2$.

**We've guessed the Born rule.**  It's a big change.  We can no longer say where an object will go, only how likely it is to go there.

**We've discovered quantum mechanics!**

(How small is $\hbar$?  When this was finally tested, in 1927, by [bouncing electrons off a nickel crystal](https://www.nature.com/articles/119558a0) whose rows of atoms play the role of the slits, the wavelength matched $\hbar \approx 10^{-34}$ joule seconds.  A ball with a mass of $0.1$ kg thrown at $10$ m/s has an $\frac{S}{\hbar}$ of about $5 \times 10^{34}$ after one second, so it's no surprise that nobody in the 1700s noticed.  For an electron crossing an atom, it's about $1$, and there's no such thing as *the* path.)

We've skipped over what it really means to add up infinitely many paths, which takes real care, and we've only used our low velocity action.  But this way of thinking about quantum mechanics is a real one.  It was [developed by Feynman in 1948](https://authors.library.caltech.edu/records/9h858-5hv71), more than 20 years after quantum mechanics was first discovered by a very different route.

## Conclusion

And that's as far as we'll go!  We started with $F=ma$, and every step since has been either calculus, or a guess that the pattern we'd just found was more than a coincidence.

Those guesses gave us relativity, electromagnetism, gravity and quantum mechanics.  What they couldn't give us is the values of $c$, $G$ and $\hbar$, or any guarantee that we'd guessed right.  For that, we have to go out and measure.

There's also an obvious next step that we haven't taken.  We only summed over the paths of an object, but the electromagnetic field and the metric have actions too.  Doing the same for the electromagnetic field leads to quantum electrodynamics.  Doing it for the metric, and so for gravity, is still an open problem today.


<!--
# OLD

Thie section contains some alterantive derivations, not yet complete.

### Motion of an object in curved spacetime

Given that there is no external force/potential, and that instead we have changed the shape of spacetime, we expect that relative to this new coordinates, on object does not accelerate.

$$ \frac{d^2 X^\mu}{dT^2} = 0$$

Where $X^\mu$ is the spacetime position of the object, and $T = X_0$.  This says that the object itself perceived no acceleration (and hence no force) in it's own local coordinates.

With this - we can do a few lines of algebra to get:

$$ \frac{dX^\mu}{dT} = \frac{dx^\nu}{dT}\frac{\partial X^\mu}{\partial x^\nu} $$
$$ \frac{d^2 X^\mu}{dT^2} = \frac{d^2 x^\nu}{dT^2}\frac{\partial X^\mu}{\partial x^\nu} + \frac{dx^\nu}{dT}\frac{dx^\alpha}{dT}\frac{\partial^2 X^\mu}{\partial x^\nu\partial x^\alpha} $$
$$ 0 = \frac{d^2 x^\nu}{dT^2}\frac{\partial X^\mu}{\partial x^\nu} + \frac{dx^\nu}{dT}\frac{dx^\alpha}{dT}\frac{\partial^2 X^\mu}{\partial x^\nu\partial x^\alpha} $$
$$ \frac{d^2 x^\nu}{dT^2}\frac{\partial X^\mu}{\partial x^\nu} = - \frac{dx^\nu}{dT}\frac{dx^\alpha}{dT}\frac{\partial^2 X^\mu}{\partial x^\nu\partial x^\alpha} $$
$$ \frac{d^2 x^\lambda}{dT^2} = - \frac{dx^\nu}{dT}\frac{dx^\alpha}{dT}\left[\frac{\partial^2 X^\mu}{\partial x^\nu\partial x^\alpha}\frac{\partial x^\lambda}{\partial X^\mu} \right]$$

Calling the term in square brackets $\Gamma^\lambda_{\nu\alpha} = \frac{\partial^2 X^\mu}{\partial x^\nu\partial x^\alpha}\frac{\partial x^\lambda}{\partial X^\mu}$ we get:

$$ \frac{d^2 x^\lambda}{dT^2} = - \Gamma^\lambda_{\nu\alpha} \frac{dx^\nu}{dT}\frac{dx^\alpha}{dT}$$

-->