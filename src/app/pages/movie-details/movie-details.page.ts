import { Component, OnInit } from '@angular/core';
import {
  CommonModule,
  NgIf,
  NgFor,
  DatePipe,
  CurrencyPipe,
} from '@angular/common';
import { ActivatedRoute } from '@angular/router';

// Import ALL Ionic components used in your HTML template
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonText,
  IonLabel,
  IonItem,
  IonIcon,
  IonButton,
  IonFooter,
  LoadingController, // Re-adding for better UX (Loading indicator)
} from '@ionic/angular/standalone';

import { Movie } from 'src/app/services/movie';
import { environment } from 'src/environments/environment';
import { addIcons } from 'ionicons';
import { cashOutline, calendarOutline, openOutline } from 'ionicons/icons';

// Initialize icons used in the template
addIcons({ cashOutline, calendarOutline, openOutline });

@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  // 👈 1. KEY STANDALONE FLAG
  standalone: true,
  // 👈 2. IMPORTS REQUIRED BY THE TEMPLATE
  imports: [
    CommonModule,
    NgIf, // For *ngIf="movie as movie;"
    NgFor, // For *ngFor="let g of movie.genres"
    DatePipe, // For | date pipe
    CurrencyPipe, // For | currency pipe

    // Ionic Components (all tags used in your HTML)
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonBackButton,
    IonButtons,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonText,
    IonLabel,
    IonItem,
    IonIcon,
    IonButton,
    IonFooter,
  ],
})
export class MovieDetailsPage implements OnInit {
  movie: any | null = null;
  imageBaseUrl = environment.images;

  // Added LoadingController back for better user experience
  constructor(
    private route: ActivatedRoute,
    private movieService: Movie,
    private loadingCtrl: LoadingController
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    // Added loading indicator logic
    const loading = await this.loadingCtrl.create({
      message: 'Loading details...',
      spinner: 'bubbles',
    });
    await loading.present();

    if (id) {
      this.movieService.getMovieDetails(id).subscribe({
        next: (res) => {
          this.movie = res;
          loading.dismiss();
        },
        error: (err) => {
          console.error(err);
          loading.dismiss();
        },
      });
    } else {
      loading.dismiss();
    }
  }

  // Corrected method signature to safely use movie.homepage
  openHomepage(url: string) {
    if (url) {
      window.open(url, '_blank');
    }
  }
}
