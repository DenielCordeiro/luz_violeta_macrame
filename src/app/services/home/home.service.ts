import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CrudHomeService } from './crud-home/crud-home.service';
import { HomeContents } from 'src/app/interfaces/home.interface';

@Injectable({
	providedIn: 'root'
})
export class HomeService extends CrudHomeService<HomeContents> {

	constructor(public httpClient: HttpClient) {
		super(httpClient, '/home');
	}
}
