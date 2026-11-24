import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class SideMenuCartService {
    // public isSideMenuOpen: signal<boolean> = new signal<boolean>(false);
    
    constructor() {}
    
    public toggleSideMenu(): void {
        // this.isSideMenuOpen.set(!this.isSideMenuOpen());
    }

}