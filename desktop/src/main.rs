use argon2::{Algorithm, Argon2, Params, Version};
use fltk::{
    app,
    button::Button,
    enums::{Align, Color},
    frame::Frame,
    group::Flex,
    input::{Input, InputType},
    output::Output,
    prelude::*,
    window::Window,
};
use hmac::{Hmac, Mac};
use sha2::{Digest, Sha256};

const ARGON_MEMORY_KIB: u32 = 65_536;
const ARGON_ITERATIONS: u32 = 3;
const ARGON_PARALLELISM: u32 = 1;
const MASTER_KEY_LENGTH: usize = 32;
const PASSWORD_CHARSET: &[u8] =
    b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*-_=+[]{}|;:,.<>?";

fn derive_password_hash(password: &str, text: &str) -> Result<String, String> {
    let context_digest = Sha256::digest(format!("pass-hsh:{text}").as_bytes());
    let salt = &context_digest[..16];
    let params = Params::new(
        ARGON_MEMORY_KIB,
        ARGON_ITERATIONS,
        ARGON_PARALLELISM,
        Some(MASTER_KEY_LENGTH),
    )
    .map_err(|error| error.to_string())?;
    let argon = Argon2::new(Algorithm::Argon2id, Version::V0x13, params);
    let mut master_key = [0_u8; MASTER_KEY_LENGTH];
    argon
        .hash_password_into(password.as_bytes(), salt, &mut master_key)
        .map_err(|error| error.to_string())?;

    let mut mac = Hmac::<Sha256>::new_from_slice(&master_key).map_err(|error| error.to_string())?;
    mac.update(text.as_bytes());
    let signature = mac.finalize().into_bytes();
    Ok(signature
        .iter()
        .map(|byte| PASSWORD_CHARSET[*byte as usize % PASSWORD_CHARSET.len()] as char)
        .collect())
}

fn main() {
    let app = app::App::default();
    app::set_scheme(app::Scheme::Gtk);
    app::background(18, 26, 36);
    app::background2(10, 15, 21);
    app::foreground(232, 238, 246);

    let mut window = Window::new(100, 100, 540, 500, "pass-hsh");
    window.set_color(Color::from_rgb(18, 26, 36));

    let mut layout = Flex::default_fill().column();
    layout.set_margin(24);
    layout.set_pad(8);

    let mut title = Frame::default().with_label("pass-hsh  /  deterministic passwords");
    title.set_label_size(20);
    title.set_align(Align::Left | Align::Inside);
    layout.fixed(&title, 38);

    let mut password_label = Frame::default().with_label("Master password");
    password_label.set_align(Align::Left | Align::Inside);
    layout.fixed(&password_label, 20);
    let mut password_row = Flex::default().row();
    let mut password = Input::default();
    password.set_type(InputType::Secret);
    let mut show_password = Button::default().with_label("Show");
    password_row.fixed(&show_password, 80);
    password_row.end();
    layout.fixed(&password_row, 38);

    let mut context_label = Frame::default().with_label("Context text");
    context_label.set_align(Align::Left | Align::Inside);
    layout.fixed(&context_label, 20);
    let context = Input::default().with_size(0, 38);
    layout.fixed(&context, 38);

    let mut derive_button = Button::default().with_label("Generate password");
    derive_button.set_color(Color::from_rgb(45, 212, 191));
    derive_button.set_label_color(Color::from_rgb(12, 17, 24));
    layout.fixed(&derive_button, 38);

    let mut output_label = Frame::default().with_label("Derived password");
    output_label.set_align(Align::Left | Align::Inside);
    layout.fixed(&output_label, 20);
    let output = Output::default().with_size(0, 38);
    layout.fixed(&output, 38);

    let mut status = Frame::default().with_label("Results are generated locally.");
    status.set_align(Align::Left | Align::Inside);
    layout.fixed(&status, 22);
    let mut copy_button = Button::default().with_label("Copy password");
    layout.fixed(&copy_button, 34);

    let mut contact_row = Flex::default().row();
    let mut author = Frame::default().with_label("Philopaater Waheed");
    author.set_align(Align::Left | Align::Inside);
    contact_row.fixed(&author, 190);
    let mut github = Button::default().with_label("GitHub");
    contact_row.fixed(&github, 72);
    let mut linkedin = Button::default().with_label("LinkedIn");
    contact_row.fixed(&linkedin, 84);
    let mut website = Button::default().with_label("Website");
    contact_row.fixed(&website, 74);
    contact_row.end();
    layout.fixed(&contact_row, 34);

    layout.end();
    window.end();
    window.show();

    let context_input = context.clone();
    let password_input = password.clone();
    let mut password_for_toggle = password.clone();
    let mut is_password_visible = false;
    show_password.set_callback(move |button| {
        is_password_visible = !is_password_visible;
        password_for_toggle.set_type(if is_password_visible {
            InputType::Normal
        } else {
            InputType::Secret
        });
        password_for_toggle.redraw();
        button.set_label(if is_password_visible { "Hide" } else { "Show" });
    });

    let mut result_output = output.clone();
    let mut result_status = status.clone();
    let mut github_status = status.clone();
    github.set_callback(move |_| {
        if let Err(error) = open::that("https://github.com/philopaterwaheed") {
            github_status.set_label(&format!("Could not open GitHub: {error}"));
        }
    });

    let mut linkedin_status = status.clone();
    linkedin.set_callback(move |_| {
        if let Err(error) = open::that("https://www.linkedin.com/in/philopater-waheed-561292227/") {
            linkedin_status.set_label(&format!("Could not open LinkedIn: {error}"));
        }
    });

    let mut website_status = status.clone();
    website.set_callback(move |_| {
        if let Err(error) = open::that("https://philopaterwaheed.github.io/") {
            website_status.set_label(&format!("Could not open website: {error}"));
        }
    });

    derive_button.set_callback(move |_| {
        let password_value = password_input.value();
        let context_value = context_input.value();
        if password_value.is_empty() || context_value.is_empty() {
            result_status.set_label("Enter both fields to generate a password.");
            result_output.set_value("");
            return;
        }

        match derive_password_hash(&password_value, &context_value) {
            Ok(value) => {
                result_output.set_value(&value);
                result_status.set_label("Generated locally. Same inputs always match.");
            }
            Err(error) => result_status.set_label(&format!("Could not generate password: {error}")),
        }
    });

    let output_for_copy = output.clone();
    let mut copy_status = status.clone();
    copy_button.set_callback(move |_| {
        let value = output_for_copy.value();
        if value.is_empty() {
            copy_status.set_label("Generate a password before copying.");
            return;
        }
        app::copy(&value);
        copy_status.set_label("Copied to clipboard.");
    });

    if let Err(error) = app.run() {
        eprintln!("Desktop application error: {error}");
    }
}

#[cfg(test)]
mod tests {
    use super::derive_password_hash;

    #[test]
    fn matches_web_implementation_fixture() {
        assert_eq!(
            derive_password_hash("fixture-master", "example.com").unwrap(),
            "jc]g@mR[w+mf}YhKAq0uEg5iePtGRS!#"
        );
    }
}
