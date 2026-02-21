import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { BookService } from "./book-service";
import { AddBook, AddBookFailure, AddBookSuccess } from "./book.action";
import { mergeMap , map, catchError, of} from "rxjs";

@Injectable()
export class BookEffects{
    
     private actions$ = inject(Actions);
    private bookService = inject(BookService);

    //THis is an NgRx Effect that responds to 'AddBook' actions
    addBook$ = createEffect(()=> this.actions$.pipe(

        //Listen for actions of type 'AddBook'
        ofType(AddBook),

        //For each 'AddBook' action, call 'addBook' on the book service
        //'mergeMap' allows multiple concurrent 'addBook' calls
        mergeMap((action) => this.bookService.addBook(action)
            .pipe(
                
                // If the 'addBook' call is successful, dispatch 'AddBookSuccess' action with the book
                map(book => AddBookSuccess(book)),

                // If the 'addBook' call falis , dispatch ' AddBookFailure' action with the error
                catchError((error) => of(AddBookFailure({error})))
            ))
    ))

}