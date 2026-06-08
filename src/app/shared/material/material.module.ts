import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { MatButtonModule } from "@angular/material/button";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule} from "@angular/material/icon";
import { MatDialogModule} from "@angular/material/dialog";

let matArr = [
  MatButtonModule,
  FormsModule,
  MatSnackBarModule,
  MatCardModule,
  MatIconModule,
  MatDialogModule
]

@NgModule({
    imports : [...matArr],
    exports : [...matArr]
})

export class MaterialModule{

}