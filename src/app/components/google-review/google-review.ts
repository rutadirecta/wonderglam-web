import { Component, input } from "@angular/core";
import { PlaceReview } from "../../services/google-place-reviews.service";

@Component({
  selector: "app-google-review",
  imports: [],
  templateUrl: "./google-review.html",
})
export class GoogleReview {
  review = input.required<PlaceReview>();
}
