import {
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  signal,
} from "@angular/core";
import { GoogleReview } from "../../components/google-review/google-review";
import { RouterLink } from "@angular/router";
import { GoogleMap } from "@angular/google-maps";

declare const google: any;

@Component({
  selector: "app-home-page",
  imports: [GoogleReview, RouterLink],
  templateUrl: "./home-page.html",
})
export class HomePage implements OnInit, OnDestroy {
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

  public reviews: any[] = [];

  ngOnInit(): void {
    this.startAutoScroll();
  }

  ngAfterViewInit() {
    const service = new google.maps.places.PlacesService(
      document.createElement("div")
    );
    service.getDetails(
      {
        placeId: "ChIJfbDAlyq_YoYR4QU12zFH1ds",
        fields: ["reviews"],
        language: "es",
      },
      (place: any, status: any) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place) {
          if (place.reviews && place.reviews.length > 0) {
            this.reviews = place.reviews;
            console.log("Place Reviews:", this.reviews);
          } else {
            console.log("No reviews found for this place.");
          }
        } else {
          console.error("Error fetching place details:", status);
        }
      }
    );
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
