import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

export interface PlaceReview {
  author_name?: string;
  author_url?: string;
  profile_photo_url?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
  language?: string;
  original_language?: string;
  time?: number;
  translated: boolean;
}

interface PlaceDetailsResponse {
  result?: {
    reviews?: PlaceReview[];
  };
}

@Injectable({ providedIn: "root" })
export class GooglePlaceReviewsService {
  private readonly endpoint =
    "https://maps.googleapis.com/maps/api/place/details/json";
  private readonly placeId = "ChIJfbDAlyq_YoYR4QU12zFH1ds";
  private readonly apiKey = "AIzaSyAYPhr7RW_4Evi9w0YesEyoVHHiZTRZMyw";

  public reviews: PlaceReview[] = [
    {
      author_name: "Miha Ramos Diaz",
      author_url:
        "https://www.google.com/maps/contrib/110089832403036395765/reviews",
      language: "es",
      original_language: "es",
      profile_photo_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjXgttrpwOXHX6wGrsfitHEGkpoW344lQLCAdfgMxVR2QVsWuPM=s128-c0x00000000-cc-rp-mo",
      rating: 5,
      relative_time_description: "Hace 3 meses",
      text: "Muchísimas gracias por el servicio de maquillaje y peinado a domicilio para la obra de teatro en la que participo mi hija , súper profesionales , atentos a todas nuestras necesidades , muy puntuales , el trato de las chicas de staff super ameno, mi hija quedó espectacular Wonderglam y su staff altamente recomendable, mil gracias ⭐️⭐️⭐️⭐️⭐️",
      time: 1749647896,
      translated: false,
    },
    {
      author_name: "Raul Gutiérrez",
      author_url:
        "https://www.google.com/maps/contrib/115100542279744318947/reviews",
      language: "es",
      original_language: "es",
      profile_photo_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjU7bfEhsR6gUyxVLXxOo4Jsc_AlMxXT8uZb-9NXIVqtptjC2qtzOg=s128-c0x00000000-cc-rp-mo",
      rating: 5,
      relative_time_description: "Hace 2 meses",
      text: "Fue fabuloso haber tomado el curso de pelucas aunque tenia concimi3nto de pelucas en este curso aprendí para ser mas profesional en trabajar las pelucas gracias por todo lo recomiendo al 100%",
      time: 1753421944,
      translated: false,
    },
    {
      author_name: "Miros Ruelas",
      author_url:
        "https://www.google.com/maps/contrib/100257197184942792095/reviews",
      language: "es",
      original_language: "es",
      profile_photo_url:
        "https://lh3.googleusercontent.com/a/ACg8ocKp1T6Ug3im8wBIz3Nxma9G20i9hWWOuiWw0KZTW0ktSP-oDQ=s128-c0x00000000-cc-rp-mo",
      rating: 5,
      relative_time_description: "Hace 5 meses",
      text: "Me encanto el ambiente que hay en el lugar, todos muy amables y atentos, sin mencionar la calidad de las clases. Definitivamente volveré para otros cursos, los recomiendo al 100%",
      time: 1744658823,
      translated: false,
    },
    {
      author_name: "María Fernanda Muñoz",
      author_url:
        "https://www.google.com/maps/contrib/105369208519089605481/reviews",
      language: "es",
      original_language: "es",
      profile_photo_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjVRv9ltvhorKlnanHFuCwoyifLn_dsUp_RXR8iu32MVO64SUJoN9g=s128-c0x00000000-cc-rp-mo",
      rating: 5,
      relative_time_description: "Hace un año",
      text: "Me gustó muchísimo la atención de las encargadas que me asesoraron para los cursos de maquillista, fueron muy amables y la relación precio-calidad que ofrecen en las clases es excelente. Buenas instalaciones y buen ambiente para aprender 🥰",
      time: 1724179682,
      translated: false,
    },
    {
      author_name: "Valeria Martínez",
      author_url:
        "https://www.google.com/maps/contrib/116318511448442711438/reviews",
      language: "es",
      original_language: "es",
      profile_photo_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjWcPCwJfL8cZoPTxQTAprlmomiXvwjs-G_PPCYQd_REWwakvnvrCA=s128-c0x00000000-cc-rp-mo",
      rating: 5,
      relative_time_description: "Hace un año",
      text: "Excelente lugar, con muy buenas instalaciones y excelentes maestras para el curso de automaquillaje 😍 respondían a cualquier duda y enseñaban de una muy bonita manera con paciencia, muy buen trato que recibí! Quedé encantada, ahí mismo conseguí mis brochas para maquillarme",
      time: 1724247146,
      translated: false,
    },
  ];

  constructor(private readonly http: HttpClient) {}

  getReviews(): Observable<PlaceReview[]> {
    const params = new HttpParams()
      .set("place_id", this.placeId)
      .set("key", this.apiKey)
      .set("fields", "reviews");

    return this.http
      .get<PlaceDetailsResponse>(this.endpoint, { params })
      .pipe(map((response) => response.result?.reviews ?? []));
  }
}
