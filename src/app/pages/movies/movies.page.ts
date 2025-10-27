import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  InfiniteScrollCustomEvent,
  LoadingController,
  // ... all other Ionics components
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonBadge,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
} from '@ionic/angular/standalone';

// CRITICAL FIX: Ensure 'Movie' is imported as the SERVICE class
// Assuming the service is now named 'Movie' and ApiResult is also there:
import { Movie, ApiResult } from 'src/app/services/movie';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.page.html',
  styleUrls: ['./movies.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    // All Ionic components used in movies.page.html
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    IonBadge,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
    NgFor,
    DatePipe, // Added DatePipe for | date pipe in HTML
  ],
})
export class MoviesPage implements OnInit {
  // --- Properties from Tutorial ---
  movies: any[] = [];
  currentPage = 1;
  imageBaseUrl = environment.images;

  // --- Constructor and Dependencies ---
  constructor(
    private movieService: Movie, // ✅ Injection type is now correctly 'Movie'
    private loadingCtrl: LoadingController
  ) {}

  // --- Lifecycle Hook ---
  ngOnInit() {
    this.loadMovies();
  }

  // --- Methods from Tutorial ---
  async loadMovies(event?: InfiniteScrollCustomEvent) {
    const loading = await this.loadingCtrl.create({
      message: 'Loading..',
      spinner: 'bubbles',
    });
    await loading.present();

    //  Using the injected property name 'movieService' (Best Practice)
    this.movieService.getTopRatedMovies(this.currentPage).subscribe(
      (res: ApiResult) => {
        loading.dismiss();
        this.movies.push(...res.results);

        event?.target.complete();

        if (event) {
          event.target.disabled = res.total_pages === this.currentPage;
        }
      },
      (err: any) => {
        console.error('API Error:', err); // Use console.error for errors
        loading.dismiss();
      }
    );
  }

  loadMore(event: InfiniteScrollCustomEvent) {
    this.currentPage++;
    this.loadMovies(event);
  }
}
