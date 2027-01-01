---
title: "Typed Lambda Calculus and the Price of the Y Combinator in Go"
date: 2027-01-01T21:25:14Z
description: "What happens to the lambda calculus in Go if types can't mention themselves?"
tags: ["go", "lambda calculus", "types", "lean"]
draft: false
---

In an [earlier post](/posts/untyped-lambda-calculus/), everything — booleans, numbers, the Y combinator, factorial — came out of one odd Go type:

```go
type V func(v V) V
```

The odd part is that `V` mentions itself. So what happens if we don't allow that?

Go has generics now, which it didn't when I wrote that post, so let's use those instead. The rules: only functions, no type that mentions itself, and (like last time) no function that calls itself by name.

Booleans still work:

```go
func tru[A, B any](x A) func(B) A {
	return func(y B) A { return x }
}
func fals[A, B any](x A) func(B) B {
	return func(y B) B { return y }
}
```

And numbers:

```go
type N[A any] func(func(A) A) func(A) A

func zero[A any](f func(A) A) func(A) A {
	return func(x A) A { return x }
}
func one[A any](f func(A) A) func(A) A {
	return func(x A) A { return f(x) }
}
func two[A any](f func(A) A) func(A) A {
	return func(x A) A { return f(f(x)) }
}
func plus[A any](m N[A]) func(N[A]) N[A] {
	return func(n N[A]) N[A] {
		return func(f func(A) A) func(A) A {
			return func(x A) A {
				return m(f)(n(f)(x))
			}
		}
	}
}
```

The bodies are the same as before, but the types say more. Last time I had to sneak side effects into `toInt` to see what a number was. Now `A` can just be `int`:

```go
func toInt(n N[int]) int {
	return n(func(i int) int { return i + 1 })(0)
}
```

`toInt(plus[int](two)(one))` is `3`. So far we've given up nothing.

## Losing Y

Now for `Y`. The heart of it was `f(x(x))`, so let's start there, with a guess at the type of `x`:

```go
func Y[A any](f func(A) A) A {
	w := func(x func(A) A) A { return f(x(x)) }
	return w(w)
}
```

```
cannot use x (variable of type func(A) A)
    as A value in argument to x
```

`x` takes an `A`, but we're passing it `x`. So its parameter should have the type of `x`, making it a `func(func(A) A) A`. But now that's the type of `x`, so the parameter has to change again. We're chasing a type `X` that equals `func(X) A`, a type that mentions itself. That's the one thing we banned.

So no `Y`, and with it goes the way we wrote `fact`. What did we get in exchange?

## Filling in the blanks

Look at `tru` again, but cover up the body:

```go
func tru[A, B any](x A) func(B) A
```

It has to produce an `A`, for any type `A` at all, and the only `A` around is `x`. The signature all but writes the function. Does that always happen? Let's try some other signatures:

```go
func apply[A, B any](f func(A) B, a A) B
func compose[A, B, C any](
	f func(A) B, g func(B) C) func(A) C
func convert[A, B any](a A) B
func backwards[A, B any](f func(A) B, b B) A
```

The first two are easy: `return f(a)`, and `return func(a A) C { return g(f(a)) }`.

But `convert` is stuck. We have an `A`, we need a `B`, and we know nothing about either. `backwards` is stuck too: `f` goes the wrong way.

Try reading them aloud, with `func(A) B` as "if A then B":

- `apply`: if A then B, and A. So B.
- `compose`: if A then B, and if B then C. So if A then C.
- `convert`: A. So B, whatever B is.
- `backwards`: if A then B, and B. So A.

The first two are valid arguments. The third is nonsense, and the fourth is a classic mistake: rain makes the street wet, but a wet street doesn't mean it rained. The signatures we can fill in are the arguments that hold up!

Four examples aren't a proof, but let's take the pattern seriously. A type is a claim, and a function of that type is a proof of it. To prove "if A then B", write something that turns any proof of A into a proof of B. Calling a function is using an "if".

This is called the [Curry–Howard correspondence](https://en.wikipedia.org/wiki/Curry%E2%80%93Howard_correspondence). The little language we've been using, minus the generics, is the [simply typed lambda calculus](https://en.wikipedia.org/wiki/Simply_typed_lambda_calculus). The logic is a strict one, called constructive: to prove "P or not P" you'd have to hand over one of the two, so you don't get it for free.

## Cheating

Of course, this is Go, and Go will happily let me fill in `convert`:

```go
func convert[A, B any](a A) B { panic("trust me") }
```

```go
func convert[A, B any](a A) B { var b B; return b }
```

```go
func convert[A, B any](a A) B {
	return convert[A, B](a)
}
```

A panic, a zero value, and a function that calls itself forever. All three compile, and all three "prove" that anything follows from anything. Our rules already exclude them: panics and zero values were never on the list, and functions calling themselves were banned outright.

But what about the rule we started with? We wanted an `X` equal to `func(X) A`, and Go does let us write that down:

```go
type R[T any] func(R[T]) T
```

It's `V` again, except that it returns a `T`. With it, `Y` typechecks, thunk and all:

```go
func Y[A, B any](
	f func(func(A) B) func(A) B) func(A) B {
	w := func(x R[func(A) B]) func(A) B {
		return func(a A) B { return f(x(x))(a) }
	}
	return w(w)
}
```

This one really works, and `fact` is back. But now we know how to read a signature. Write P for "if A then B", and `Y` says: *if assuming P gets you to P, then P.*

That's circular reasoning! And getting from P to P is easy, just return what you were given:

```go
func convert[A, B any](a A) B {
	same := func(f func(A) B) func(A) B { return f }
	return Y(same)(a)
}
```

No panic, no zero value, and nothing calls itself by name. It compiles, so by our reading it's a proof that anything follows from anything. Run it, and it overflows the stack. The `B` it promised never arrives.

So the trick that gave us recursion last time is the same trick that lets us prove anything. If we want to trust types as proofs, `Y` is what we have to give up. (Recursion that's sure to finish, like counting down to zero, is fine. It does deliver what it promised.)

## What Go can't say

With `Y` gone, what would we like to prove? Something about those numbers would be nice, like `plus(n)(zero)` being the same as `n`. We can test it for `two`:

```go
toInt(plus[int](two)(zero)) == toInt(two)
```

But we want it for every `n`. We proved "if A then B" with a function that takes any proof of A and returns a proof of B. Maybe "for every `n`" works the same way: a function that takes any `n`, and returns a proof about that `n`:

```go
func plusZero(n N) /* plus(n)(zero) == n ??? */
```

There's nothing to write there. The return type has to mention `n`, and `n` is a value. Go's types can mention other types, but not a function's arguments.

So here's the leap: suppose they could. We'd need a different language, and [Lean](https://lean-lang.org/) is one. Here are the same numbers, with the type `A` now passed as an ordinary argument:

```lean
def N := (A : Type) → (A → A) → A → A

def zero : N := fun _ _ x => x
def plus (m n : N) : N :=
  fun A f x => m A f (n A f x)

theorem plus_zero (n : N) : plus n zero = n := rfl
```

`theorem` looks new, but `plus_zero` is the function we wanted. It takes an `n`, and its return type mentions that `n`. Types that can do this are called [dependent types](https://en.wikipedia.org/wiki/Dependent_type).

The body is just `rfl`, "both sides are the same". To see why that's enough, put `zero` into `plus`: `n A f (zero A f x)` is `n A f x`, which is what `n` does anyway. Lean does that substitution itself while comparing the types. Claim that `plus n one = n` instead, and it's a type error.

And what about `R`? Lean does let some types mention themselves, like lists. But try to define `R` as a data type and it's rejected, because `R` is the input of its own function.

Notice how little there is to trust. Checking the proof was just checking that a function has the type it claims. It doesn't matter who wrote the function, or how long it took them to find it. We have to read the claim and agree it's the one we meant, but after that only the type checker has to be right. And all it did here was substitute and compare, which doesn't take a big program.
