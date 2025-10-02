import { Component, inject } from "@angular/core";
import { GoogleReview } from "../../components/google-review/google-review";
import { GooglePlaceReviewsService } from "../../services/google-place-reviews.service";

@Component({
  selector: "app-home-page",
  imports: [GoogleReview],
  templateUrl: "./home-page.html",
})
export class HomePage {
  private googlePlaceReviewsService = inject(GooglePlaceReviewsService);
  reviews = this.googlePlaceReviewsService.reviews;
  // reviews = this.googlePlaceReviewsService
  //   .getReviews()
  //   .subscribe((reviews) => console.log(reviews));
}
