import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { HomeService } from '../services/home/home.service';

import { HomeContents } from '../interfaces/home.interface';

@Component({
	selector: 'app-home',
	standalone: true,
	imports: [RouterLink, MatIconModule],
	templateUrl: './home.component.html',
	styleUrls: ['./home.component.sass'],
})
export class HomeComponent {
	public contents: HomeContents = {};
	private homeService: HomeService = inject(HomeService);

	constructor() {
		this.gettingDataContents();
	}

	public gettingDataContents(): void {
		this.homeService.getHomeData()
			.then((result: HomeContents) => {
				this.contents = result;
			})
			.catch((error: any) => {
				console.error('Error fetching home data:', error);
			});
	}
}
