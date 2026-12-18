import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';

import { BaseCrud } from 'src/app/interfaces/base-crud.interface'
import { HomeContents } from 'src/app/interfaces/home.interface';

import { environment } from 'src/environments/environment';

@Injectable({
	providedIn: 'root'
})
export abstract class CrudHomeService<T extends BaseCrud> {
	http!: HttpClient;
	route!: string;

	constructor(
		http: HttpClient,
		route: string,
	) {
		this.http = http;
		this.route = environment.api + route;
	}

	public async getHomeData(): Promise<HomeContents> {
		return await lastValueFrom(this.http.get<HomeContents>(this.route))
			.then(result => {
				return result as T as HomeContents;
			});
	}

	public async onlyFirtCreateHomeData(HomeData: FormData): Promise<HomeContents> {
		return await lastValueFrom(this.http.post<HomeContents>(this.route, HomeData))
			.then(result => {
				return result as T as HomeContents;
			});
	}

	public async updateHomeData(HomeData: FormData, home_id: string): Promise<HomeContents> {
		return await lastValueFrom(this.http.put<HomeContents>(`${this.route}/${home_id}`, HomeData))
			.then(result => {
				return result as T as HomeContents;
			});
	}

	public async deleteHomeData(home_id: string): Promise<HomeContents> {
		return await lastValueFrom(this.http.delete<HomeContents>(`${this.route}/${home_id}`))
			.then(result => {
				return result as T as HomeContents;
			});
	}
}
