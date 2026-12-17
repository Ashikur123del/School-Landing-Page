import { Component } from '@angular/core';
import { Banner } from '../../components/banner/banner';
import { Counter } from '../../components/counter/counter';
import { Tutorial } from '../../components/tutorial/tutorial';
import { Speach } from '../../components/speach/speach';
import { Corner } from '../../components/corner/corner';
import { Management } from '../../components/management/management';
import { History } from '../../components/history/history';
import { Statistics } from '../../components/statistics/statistics';
import { Gallery } from '../../components/gallery/gallery';
import { Hajira } from '../../components/hajira/hajira';
import { Program } from '../../components/program/program';
import { Follow } from '../../components/follow/follow';
import { Event } from '../../components/event/event';
import { Onlineclass } from '../../components/onlineclass/onlineclass';
import { Fastival } from '../../components/fastival/fastival';
import { Review } from '../../components/review/review';
import { Ourteacher } from '../../components/ourteacher/ourteacher';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Banner, Counter, Tutorial, Speach, Corner, Ourteacher, Management, History, Statistics, Gallery,
    Hajira, Program, Follow, Event, Onlineclass, Fastival, Review
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}

