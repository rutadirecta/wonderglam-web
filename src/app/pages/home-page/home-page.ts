import {
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from "@angular/core";
import { GoogleReview } from "../../components/google-review/google-review";
import { GooglePlaceReviewsService } from "../../services/google-place-reviews.service";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-home-page",
  imports: [GoogleReview, RouterLink],
  templateUrl: "./home-page.html",
})
export class HomePage implements OnInit, OnDestroy {
  private readonly googlePlaceReviewsService = inject(
    GooglePlaceReviewsService
  );

  reviews = this.googlePlaceReviewsService.reviews;
  readonly banners = [
    {
      src: "../../../assets/home/imagenes/banner1.png",
      alt: "Wonderglam banner 1",
    },
    {
      src: "../../../assets/home/imagenes/banner2.png",
      alt: "Wonderglam banner 2",
    },
    {
      src: "../../../assets/home/imagenes/banner3.png",
      alt: "Wonderglam banner 3",
    },
    {
      src: "../../../assets/home/imagenes/banner4.png",
      alt: "Wonderglam banner 4",
    },
  ];
  readonly activeIndex = signal(0);
  readonly carouselTransform = computed(
    () => `translateX(-${this.activeIndex() * 100}%)`
  );

  private readonly autoScrollDelay = 3000;
  private autoScrollHandle: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.startAutoScroll();
  }

  ngOnDestroy(): void {
    this.stopAutoScroll();
  }

  goToSlide(index: number): void {
    if (index < 0 || index >= this.banners.length) {
      return;
    }

    if (this.activeIndex() !== index) {
      this.activeIndex.set(index);
    }

    this.restartAutoScroll();
  }

  private startAutoScroll(): void {
    if (this.banners.length <= 1) {
      return;
    }

    this.stopAutoScroll();
    this.autoScrollHandle = setInterval(() => {
      this.activeIndex.update((current) => (current + 1) % this.banners.length);
    }, this.autoScrollDelay);
  }

  private stopAutoScroll(): void {
    if (this.autoScrollHandle !== null) {
      clearInterval(this.autoScrollHandle);
      this.autoScrollHandle = null;
    }
  }

  private restartAutoScroll(): void {
    this.startAutoScroll();
  }
}
