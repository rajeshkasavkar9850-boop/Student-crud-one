import { Injectable } from "@angular/core";
import { Istd } from "../model/students";

@Injectable({
    providedIn : 'root'
})

export class StudentService{
    stdsArr : Array<Istd> = [
        {
    fname : 'Rajesh',
    lname : 'Kasavkar',
    email : 'rajesh@gmail.com',
    contact : 9876543210,
    stdId : 'std101',
    isActive : true
  },

  {
    fname : 'Rahul',
    lname : 'Sharma',
    email : 'rahul@gmail.com',
    contact : 9876543211,
    stdId : 'std102',
    isActive : true
  },

  {
    fname : 'Amit',
    lname : 'Patil',
    email : 'amit@gmail.com',
    contact : 9876543212,
    stdId : 'std103',
    isActive : false
  }
    ]
}
