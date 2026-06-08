import { Component, OnInit } from '@angular/core';
import { Istd } from '../../model/students';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  stdsArr:Array<Istd> =[
    {
    fname : 'Rajesh',
    lname : 'Kasavkar',
    email : 'rajesh@gmail.com',
    contact : 9876543210,
    stdId : '101',
    isActive : true
  },

  {
    fname : 'Rahul',
    lname : 'Sharma',
    email : 'rahul@gmail.com',
    contact : 9876543211,
    stdId : '102',
    isActive : true
  },

  {
    fname : 'Amit',
    lname : 'Patil',
    email : 'amit@gmail.com',
    contact : 9876543212,
    stdId : '103',
    isActive : false
  }
  ];
   editStdObj! : Istd
  constructor(
    private _snackBar : SnackBarService
    
  ) { }

  ngOnInit(): void {
  }

  getNewStd(stdObj : Istd){
     console.log(stdObj)
     this.stdsArr = [...this.stdsArr,stdObj]
     this._snackBar.openSnackBar(`The student "${stdObj.fname} ${stdObj.lname}" is information added sucessfully !!`)
  }

   getEditStd(editStd : Istd){
       console.log(editStd)
       this.editStdObj = editStd
   }

   getUpdatedStd(updateStd : Istd){
    let  GET_INDEX = this.stdsArr.findIndex(s => s.stdId ===updateStd.stdId)
     this.stdsArr[GET_INDEX] = updateStd
     this._snackBar.openSnackBar(`The student "${updateStd.fname} ${updateStd.fname}" is updated successfully!!`)
   }


  getRemovedId( removeId:string){
   console.log(removeId)
  let GET_INDEX = this.stdsArr.findIndex(s => s.stdId === removeId)
   let removeStds = this.stdsArr.splice(GET_INDEX,1)
   this._snackBar.openSnackBar(`The student "${removeStds[0].fname} ${removeStds[0].lname}" is information removed successsfully!! `)
  }

}
