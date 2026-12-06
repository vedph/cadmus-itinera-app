import { Routes } from '@angular/router';

import {
  AuthJwtGuardService,
  jwtGuard,
  jwtAdminGuard,
} from '@myrmidon/auth-jwt-login';
import { editorGuard } from '@myrmidon/cadmus-api';
import { pendingChangesGuard } from '@myrmidon/cadmus-core';

import { BiblioPageComponent } from './biblio-page/biblio-page.component';
import { HomeComponent } from './home/home.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { ManageUsersPageComponent } from './manage-users-page/manage-users-page.component';
import { RegisterUserPageComponent } from './register-user-page/register-user-page.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { EditFrameStatsPageComponent } from './edit-frame-stats-page/edit-frame-stats-page.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  // auth
  { path: 'login', component: LoginPageComponent },
  {
    path: 'reset-password',
    component: ResetPasswordComponent,
    canActivate: [jwtGuard],
  },
  {
    path: 'register-user',
    component: RegisterUserPageComponent,
    canActivate: [jwtAdminGuard],
  },
  {
    path: 'manage-users',
    component: ManageUsersPageComponent,
    canActivate: [jwtAdminGuard],
  },
  {
    path: 'stats',
    component: EditFrameStatsPageComponent,
    canActivate: [jwtGuard],
  },
  // cadmus - items
  {
    path: 'items/:id',
    loadComponent: () =>
      import('@myrmidon/cadmus-item-editor').then(
        (module) => module.ItemEditorComponent,
      ),
    canActivate: [jwtGuard],
    canDeactivate: [pendingChangesGuard],
  },
  {
    path: 'items',
    loadComponent: () =>
      import('@myrmidon/cadmus-item-list').then(
        (module) => module.ItemListComponent,
      ),
    canActivate: [jwtGuard],
  },
  {
    path: 'search',
    loadComponent: () =>
      import('@myrmidon/cadmus-item-search').then(
        (module) => module.ItemSearchComponent,
      ),
    canActivate: [jwtGuard],
  },
  {
    path: 'items/:id/history',
    loadComponent: () =>
      import('@myrmidon/cadmus-ui-history').then(
        (module) => module.ItemHistoryPageComponent,
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - thesauri
  {
    path: 'thesauri/:id',
    loadComponent: () =>
      import('@myrmidon/cadmus-thesaurus-editor').then(
        (module) => module.ThesaurusEditorFeatureComponent,
      ),
    canActivate: [editorGuard],
  },
  {
    path: 'thesauri',
    loadComponent: () =>
      import('@myrmidon/cadmus-thesaurus-list').then(
        (module) => module.ThesaurusListComponent,
      ),
    canActivate: [editorGuard],
  },
  // cadmus - flags
  {
    path: 'flags',
    loadComponent: () =>
      import('@myrmidon/cadmus-flags-pg').then(
        (module) => module.FlagsEditorFeatureComponent,
      ),
    canActivate: [AuthJwtGuardService],
  },
  // cadmus - parts
  {
    path: 'items/:iid/general',
    loadChildren: () =>
      Promise.all([
        import('@myrmidon/cadmus-part-general-pg'),
        import('@myrmidon/cadmus-ui-history'),
      ]).then(([module, history]) =>
        history.withHistoryRoutes(module.CADMUS_PART_GENERAL_PG_ROUTES),
      ),
    canActivate: [jwtGuard],
  },
  // itinera - parts
  {
    path: 'items/:iid/itinera',
    loadChildren: () =>
      Promise.all([
        import('@myrmidon/cadmus-part-itinera-pg'),
        import('@myrmidon/cadmus-ui-history'),
      ]).then(([module, history]) =>
        history.withHistoryRoutes(module.CADMUS_PART_ITINERA_PG_ROUTES),
      ),
    canActivate: [jwtGuard],
  },
  // codicology - parts
  {
    path: 'items/:iid/codicology',
    loadChildren: () =>
      Promise.all([
        import('@myrmidon/cadmus-part-codicology-pg'),
        import('@myrmidon/cadmus-ui-history'),
      ]).then(([module, history]) =>
        history.withHistoryRoutes(module.CADMUS_PART_CODICOLOGY_PG_ROUTES),
      ),
    canActivate: [jwtGuard],
  },
  // geography
  {
    path: 'items/:iid/geography',
    loadChildren: () =>
      Promise.all([
        import('@myrmidon/cadmus-part-geo-pg'),
        import('@myrmidon/cadmus-ui-history'),
      ]).then(([module, history]) =>
        history.withHistoryRoutes(module.CADMUS_PART_GEO_PG_ROUTES),
      ),
    canActivate: [jwtGuard],
  },
  // biblio - parts
  {
    path: 'items/:iid/biblio',
    loadChildren: () =>
      import('@myrmidon/cadmus-part-biblio-pg').then(
        (module) => module.CadmusPartBiblioPgModule,
      ),
    canActivate: [jwtAdminGuard],
  },
  // cadmus - graph
  {
    path: 'graph',
    loadComponent: () =>
      import('@myrmidon/cadmus-graph-pg-ex').then(
        (module) => module.GraphEditorExFeatureComponent,
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - preview
  {
    path: 'preview',
    loadChildren: () =>
      import('@myrmidon/cadmus-preview-pg').then(
        (module) => module.CADMUS_PART_PREVIEW_PG_ROUTES,
      ),
    canActivate: [jwtGuard],
  },
  // itinera - biblio
  {
    path: 'biblio',
    component: BiblioPageComponent,
    canActivate: [editorGuard],
  },
  // cadmus - profile import
  {
    path: 'profile/import',
    loadChildren: () =>
      import('@myrmidon/cadmus-profile-import').then(
        (module) => module.CADMUS_PROFILE_IMPORT_ROUTES,
      ),
    canActivate: [jwtAdminGuard],
  },
  // cadmus - profile editor
  {
    path: 'profile',
    loadChildren: () =>
      import('@myrmidon/cadmus-profile-editor').then(
        (module) => module.CADMUS_PROFILE_EDIT_ROUTES,
      ),
    canActivate: [jwtAdminGuard],
  },
  // cadmus - profile view
  {
    path: 'facets/graph',
    loadComponent: () =>
      import('./facet-graph-page/facet-graph-page.component').then(
        (module) => module.FacetGraphPageComponent,
      ),
    canActivate: [jwtGuard],
  },
  // fallback
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: HomeComponent },
];
