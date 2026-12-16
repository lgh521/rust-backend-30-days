# Rust Resources

## Knowledge

- [Book: *The Rust Programming Language* (Klabnik, Nichols, Krycho)](https://doc.rust-lang.org/book/)
  The spine of the course. Current text assumes Rust 1.99.1+ and `edition = "2024"`. Offline copy: `rustup doc --book`. Use for: every Day 1–21 reading.
- [Book (Brown University interactive edition)](https://rust-book.cs.brown.edu/)
  Fork of the Book by Brown's Cognitive Engineering Lab, with in-page quizzes and a reworked ownership chapter. Use for: Days 3–4 (ownership/borrowing) and any chapter you want self-tests on.
- [Rustlings](https://rustlings.rust-lang.org)
  Official small exercises, "recommended in parallel to reading the official Rust book". Use for: review days (7, 14, 21) and extra reps.
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)
  Runnable examples per concept. Use for: a second angle when a Book section doesn't click.
- [Comprehensive Rust (Google Android team)](https://google.github.io/comprehensive-rust/)
  Free multi-day course, terse and practitioner-oriented. Use for: fast review of a topic from a different author.
- [Tokio tutorial](https://tokio.rs/tokio/tutorial)
  Official async runtime tutorial: spawning, shared state, channels, I/O, select, streams, graceful shutdown, tracing, unit testing. Use for: Days 22, 26, 27.
- [axum docs (docs.rs)](https://docs.rs/axum/latest/axum/)
  axum 0.8.x: routing, handlers, extractors, responses, error handling, middleware, sharing state. Use for: Days 23–24.
- [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/)
  Library team's checklist for naming, interoperability, docs, type safety. Use for: Day 28 quality review; senior-level API taste.
- [Book: *Zero To Production In Rust* (Luca Palmieri)](https://www.zero2prod.com/)
  Paid. Builds a production email-newsletter API in Rust end to end. Use for: after Day 30 — the best next step for the backend mission.

## Wisdom (Communities)

- [Rust Users Forum](https://users.rust-lang.org/)
  Official, moderated help forum. Use for: "is this idiomatic?" questions, code review of the capstone.
- [r/rust](https://www.reddit.com/r/rust/)
  Large community; ecosystem news and discussions. Use for: crate choices, what people use in production.

## Gaps
- Database crate for Day 25 (sqlx vs diesel vs sea-orm): verify current docs and versions on the day.
- A trusted "Rust for Java developers" mapping source: none verified yet; lessons draw Java contrasts from the Book's own text.
