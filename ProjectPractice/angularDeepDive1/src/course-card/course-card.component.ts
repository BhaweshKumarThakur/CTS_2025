import { Component, EventEmitter, Input, Output } from '@angular/core';
import { COURSES } from '../db-data';
import { Course } from '../model/course';


@Component({
  selector: 'app-course-card',
  standalone: false,
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css'
})
export class CourseCardComponent {

    @Input() 
    course! : Course

    @Output('courseSelected')
    courseEmitter =  new EventEmitter<Course>();
    constructor(){
    }

    onCourseViewed() {
      console.log("card component - button clicked..");
      this.courseEmitter.emit(this.course)
    }
 }
