# pass-hsh

Deterministic password hasher for the web and desktop. Enter a master password and a context string (site, service, label); get the same derived password every time those two match. Both versions use Argon2id followed by HMAC-SHA256 locally, with no network request for hashing.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Push to GitHub and import the repo in [Vercel](https://vercel.com), or:

```bash
npx vercel
```

## Desktop

The native desktop app is built with Rust and FLTK. It does not embed or require a browser. Install Rust and Cargo, then build a release executable:

```bash
cargo build --manifest-path desktop/Cargo.toml --release
```

Run it with:

```bash
./desktop/target/release/pass-hsh-desktop
```

The release executable is native to the build machine. To create a portable executable for another operating system or CPU architecture, build with Rust for that target (and its linker/toolchain). FLTK is bundled into the application; platform system libraries may still be required. The same source can be built on Linux, macOS, and Windows.

GitHub Actions builds downloadable desktop archives for Windows, macOS, and Linux on pull requests, pushes, and manual workflow runs. Push a version tag such as `v1.0.0` to also publish the archives as a GitHub Release. Linux builds require a compatible glibc and desktop/X11 system libraries.

The Argon2id parameters are intentionally the same in both versions, including a 64 MiB memory cost. This preserves existing derived passwords, but means generation needs about 64 MiB of working memory. Lowering that cost would change every derived password and must be treated as a coordinated format change.

Check native output parity with the web implementation:

```bash
cargo test --manifest-path desktop/Cargo.toml
```
