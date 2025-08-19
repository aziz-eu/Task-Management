import { Component, computed, EventEmitter, Input, Output, output, input } from '@angular/core';
import { DUMMY_USERS } from '../dummy-user';
import { User } from './user.model';
import {CardComponent} from '../shared/card/card.component'

// type User = {
//     id: string;
//     avatar: string,
//     name: string
// }




const radmonUserIndex = Math.floor(Math.random() * DUMMY_USERS.length)

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  // @Input({required:true}) avatar!: string
  // @Input({required: true}) name!: string
  // @Input({required: true}) id!: string;
  @Input({required: true}) user!: User
  @Input({required: true}) selected!: boolean
  @Output() select = new EventEmitter<string>();

  // alternvative way to input and output declator

  // select = output<string>()
  // avatar = input.required<string>()
  // name = input.required<string>()



// selectedUser = signal(DUMMY_USERS[radmonUserIndex]); 

get imagePath(){
  return 'assets/users/'+ this.user.avatar
}
// imagePath = computed(()=> 'assets/users/'+ this.avatar()) 
onSelectUser(){
//   const radmonUserIndex = Math.floor(Math.random() * DUMMY_USERS.length)
//  this.selectedUser.set(DUMMY_USERS[radmonUserIndex])
  this.select.emit(this.user.id);
}


}
