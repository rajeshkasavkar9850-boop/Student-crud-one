import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istd } from '../../model/students';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
 
  isInEditMode : boolean = false
 
   @ViewChild('fname') fname! : ElementRef
   @ViewChild('lname') lname! : ElementRef
   @ViewChild('email') email! : ElementRef
   @ViewChild('contact') contact! : ElementRef
   @ViewChild('isActive') isActive! : ElementRef
   
   @Output() emitNewStd : EventEmitter<Istd> =new EventEmitter<Istd>()
      @Output() emitUpdatedStd: EventEmitter<Istd> =new EventEmitter<Istd>()

    @Input() getEditStd! : Istd
    constructor(
      private _uuidService : UuidService
    ) { }


  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes)
    let val = changes['getEditStd'].currentValue
    if(val){
      this.isInEditMode = true;
       this.fname.nativeElement.value = val.fname;
       this.lname.nativeElement.value = val.lname;
       this.email.nativeElement.value = val.email;
       this.contact.nativeElement.value = val.contact;
       this.isActive.nativeElement.value = val.isActive;

    }
  }

  ngOnInit(): void {
  }

  onStdAdd(){
    let stdObj : Istd ={
      fname : this.fname.nativeElement.value,
      lname : this.lname.nativeElement.value,
      email : this.email.nativeElement.value,
      contact : this.contact.nativeElement.value,
      isActive : this.isActive.nativeElement.value === 'true',
      stdId : this._uuidService.uuid()

    }
    console.log(stdObj)
    this.emitNewStd.emit(stdObj)
      this.fname.nativeElement.value =''
       this.lname.nativeElement.value =''
       this.email.nativeElement.value = ''
       this.contact.nativeElement.value = ''
       this.isActive.nativeElement.value = true
  }

    onUpdateStd(){
    let UPDATED_OBJ : Istd = {
      fname : this.fname.nativeElement.value,
      lname : this.lname.nativeElement.value,
      email : this.email.nativeElement.value,
      contact : this.contact.nativeElement.value,
      isActive : this.isActive.nativeElement.value === 'true',
      stdId : this.getEditStd.stdId

    }
    console.log(UPDATED_OBJ)
    this.emitUpdatedStd.emit(UPDATED_OBJ)
     this.fname.nativeElement.value = ''
     this.lname.nativeElement.value = ''
     this.email.nativeElement.value = ''
     this.contact.nativeElement.value = ''
     this.isActive.nativeElement.value = true
     this.isInEditMode = false 
  }
 

}
