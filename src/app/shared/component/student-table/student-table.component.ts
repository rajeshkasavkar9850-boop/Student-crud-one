import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../model/students';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
 @Input() getStdsInfo! : Array<Istd>
  @Output() emitEditStd : EventEmitter<Istd> = new EventEmitter<Istd>()
 @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
  constructor(
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

     trackByFun(index : number, student : Istd){
       return student.stdId
  }

  onRemoveStd(removeId : string){
      console.log(removeId)

       let config = new MatDialogConfig()
   config.width = '400px',
   config.disableClose = true,
   config.data = `Are you sure, You want to remove which id "${removeId}" this...?`

   let matDialogRef =this._matDialog.open(GetConfirmComponent,config)
     matDialogRef.afterClosed()
     .subscribe(GetConfirmComponent =>{
      if(GetConfirmComponent === true){
        this.emitRemoveId.emit(removeId)
      }
     })
      
  }

  onEditStd(editStd :Istd){
    console.log(editStd)
   this.emitEditStd.emit(editStd)
  }

}
