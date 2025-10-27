import { HttpClient } from '@angular/common/http'; // <-- 1. Import HttpClient
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs'; // <-- 2. Import Observable
import { environment } from 'src/environments/environment'; // <-- 3. Import environment

// 4. Define the interface for the API result
export interface ApiResult {
  page: number;
  results: any[];
  total_pages: number;
  total_results: number;
}

@Injectable({
  // Ensures the service is available application-wide in standalone mode
  providedIn: 'root',
})
export class Movie {
  // 6. Inject the HttpClient in the constructor
  constructor(private http: HttpClient) {}

  /**
   * Get a list of popular movies for a given page.
   * @param page The page number to fetch. Defaults to 1.
   * @returns An Observable of type ApiResult.
   */
  getTopRatedMovies(page = 1): Observable<ApiResult> {
    return this.http.get<ApiResult>(
      // Use template literals (backticks) to inject variables
      `${environment.baseUrl}/movie/popular?page=${page}&api_key=${environment.apiKey}`
    );
  }

  /**
   * Get detailed information for a specific movie ID.
   * @param id The movie ID.
   * @returns An Observable of type any (the detailed movie object).
   */

  getMovieDetails(id: string): Observable<any> {
    return this.http.get<ApiResult>(
      `${environment.baseUrl}/movie/${id}?api_key=${environment.apiKey}`
    );
  }
}
