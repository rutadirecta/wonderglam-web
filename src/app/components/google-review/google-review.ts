import { Component, input } from "@angular/core";

@Component({
  selector: "app-google-review",
  imports: [],
  templateUrl: "./google-review.html",
})
export class GoogleReview {
  review = input.required<any>();
}
