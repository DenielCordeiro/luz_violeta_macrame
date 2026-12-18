import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { HomeService } from 'src/app/services/home/home.service';

import { HomeContents } from 'src/app/interfaces/home.interface';

@Component({
    selector: 'app-add-or-edit-image',
    standalone: true,
    imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule],
    templateUrl: './update-home-image.component.html',
    styleUrls: ['./update-home-image.component.sass'],
})
export class UpdateHomeImageComponent implements OnInit {
    private formBuilder = inject(FormBuilder);
    private homeService = inject(HomeService);

    public form!: FormGroup;
    public files!: Set<File>;

    constructor(
        @Inject(MAT_DIALOG_DATA) public updateData: HomeContents,
        public dialogAddOrEditImage: MatDialogRef<UpdateHomeImageComponent>,
        public dialog: MatDialog,
    ) { }

    ngOnInit(): void {
        this.buildingForm();
    }

    public buildingForm(): void {
        if (this.updateData._id !== undefined) {
            this.form = this.formBuilder.group({
                "id": this.updateData._id,
            });
        } else {
            this.form = this.formBuilder.group({ });
        }
    }

    public onChangeFile(event: any): void {
        if (event.target.files && event.target.files[0]) {
            const selectFiles = <FileList>event.srcElement.files;
            const fileNames = [];
            this.files = new Set();

            for (let i = 0; i < selectFiles.length; i++) {
                fileNames.push(selectFiles[i].name);
                this.files.add(selectFiles[i]);
            }

            this.files.forEach(file => {
                this.form.patchValue({
                    file: file
                });
            });

            this.form.get('file')?.updateValueAndValidity();
        };
    }

    public buildFormData(): FormData {
        const formData = new FormData();

        formData.append('type', this.form.value.type);
        formData.append('linkProduct', this.form.value.linkProduct);
        console.log(this.form.value.file);

        formData.append('file', this.form.value.file);

        return formData;
    }

    public updatingHomeData(): void {
        const formData = this.buildFormData();

        if (this.updateData._id !== undefined) {
            this.homeService.updateHomeData(formData, this.form.value.id)
                .then(data => {
                    this.dialogAddOrEditImage.close(data);
                })
                .catch((error) => {
                    console.log(error);
                })
                .finally(() => {
                    this.dialogAddOrEditImage.beforeClosed().subscribe(() => {
                        console.log('Imagem atualizada com sucesso! ');
                    });
                });
        } else {
            this.homeService.onlyFirtCreateHomeData(formData)
                .then(data => {
                    this.dialogAddOrEditImage.close(data);
                })
                .catch((error) => {
                    console.log(error);
                })
                .finally(() => {
                    this.dialogAddOrEditImage.beforeClosed().subscribe(() => {
                        console.log('Imagem adicionada com sucesso! ');
                    });
                });
        }
    }

    public closeModal(): void {
        this.dialog.closeAll();
    }
}
