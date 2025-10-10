import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: "app-contact-page",
  imports: [ReactiveFormsModule],
  templateUrl: "./contact-page.html",
})
export class ContactPage {
  private formBuilder = inject(FormBuilder);
  private httpClient = inject(HttpClient);

  sending = false;
  successMsg = "";
  errorMsg = "";

  form = this.formBuilder.group({
    name: ["", [Validators.required, Validators.minLength(2)]],
    email: ["", [Validators.required, Validators.email]],
    phone: ["", [Validators.required]],
    message: ["", [Validators.required, Validators.minLength(10)]],
  });

  submit() {
    this.successMsg = this.errorMsg = "";
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending = true;

    // Adjust to your endpoint URL
    this.httpClient
      .post<{ ok: boolean; message: string }>(
        "https://wonderglam.mx/sender.php",
        this.form.value,
        { headers: { "Content-Type": "application/json" } }
      )
      .subscribe({
        next: (res) => {
          this.sending = false;
          this.successMsg = res.message || "¡Enviado!";
          this.form.reset();
        },
        error: (err: HttpErrorResponse) => {
          this.sending = false;
          this.errorMsg =
            err.error?.message || "No se pudo enviar. Intenta más tarde.";
        },
      });
  }
}
