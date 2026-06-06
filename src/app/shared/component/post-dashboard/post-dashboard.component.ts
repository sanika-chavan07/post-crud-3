import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from 'src/app/shared/service/snackBar.service';
import { Ipost } from 'src/app/shared/models/post';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postArr: Ipost[] = [];
  editPostObj!: Ipost;

  ngOnInit(): void {

  }

  getNewPost(post: Ipost) {
    this.postArr.push(post);
  }

  getEditPost(post: Ipost) {
    this.editPostObj = { ...post };
  }

  getUpdatedPost(updatedPost: Ipost) {
    const index = this.postArr.findIndex(
      post => post.postID === updatedPost.postID
    );

    if (index !== -1) {
      this.postArr[index] = updatedPost;
    }
  }

  getRemoveID(postID: string) {
    this.postArr = this.postArr.filter(
      post => post.postID !== postID
    );
  }
}