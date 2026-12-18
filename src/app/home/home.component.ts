import { Component, inject, OnInit } from '@angular/core';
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
export class HomeComponent implements OnInit {
	public contents: HomeContents = {};
	private homeService: HomeService = inject(HomeService);

	public ngOnInit(): void {
		this.gettingDataContents();
	}

	private async gettingDataContents(): Promise<void> {
		try {
			this.contents = await this.homeService.getHomeData();
		} catch (error) {
			console.error('Erro ao carregar dados da Home:', error);
		}
	}

	public openUpateDialog(): void {}

	public openDeleteDialog(): void {}
}
