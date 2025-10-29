// 
import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../../service/courses-list/courses.service';

@Pipe({
  name: 'courseFilter'
})
export class CourseFilterPipe implements PipeTransform {
  transform(courses: Course[], filter: any, searchText: string = ''): Course[] {
    if (!courses) return [];
    
    return courses.filter(course => {
      const matchCategory = filter.category ? course.category === filter.category : true;
      const matchLevel = filter.level ? course.level === filter.level : true;
      const matchLanguage = filter.language ? course.language === filter.language : true;
      const matchFree = filter.free ? course.free : true;
      const matchSearch = searchText ? course.title.toLowerCase().includes(searchText.toLowerCase()) : true;

      return matchCategory && matchLevel && matchLanguage && matchFree && matchSearch;
    });
  }
}
