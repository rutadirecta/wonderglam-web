import { CommonModule } from "@angular/common";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-landingpage",
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: "./landingpage.html",
})
export class Landingpage {
  private formBuilder = inject(FormBuilder);
  private httpClient = inject(HttpClient);

  sending = false;
  successMsg = "";
  errorMsg = "";
  showFullCharlie = false;
  showFullTadeo = false;
  showFullAngie = false;

  form = this.formBuilder.group({
    name: ["", [Validators.required, Validators.minLength(2)]],
    email: ["", [Validators.required, Validators.email]],
    phone: ["", [Validators.required]],
    message: [
      "Quiero informes del Diplomado de Maquillaje Profesional",
      [Validators.required, Validators.minLength(10)],
    ],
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
        "https://wonderglam.mx/sender-landing-page.php",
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
