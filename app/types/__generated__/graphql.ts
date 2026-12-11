/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  ClockTime: { input: unknown; output: unknown; }
  Date: { input: unknown; output: unknown; }
  Time: { input: unknown; output: unknown; }
};

export type AccessChannel = {
  __typename: 'AccessChannel';
  channel_id: Scalars['Int']['output'];
  device_id: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  state?: Maybe<AccessChannelState>;
  temp_duration: Scalars['Int']['output'];
};

export enum AccessChannelState {
  AlwaysOn = 'ALWAYS_ON',
  Fault = 'FAULT',
  Idle = 'IDLE',
  LockedOut = 'LOCKED_OUT',
  Unlocked = 'UNLOCKED'
}

export type AccessComponent = {
  __typename: 'AccessComponent';
  children: Array<AccessComponent>;
  sn: Scalars['String']['output'];
  type: Scalars['Int']['output'];
};

export type AccessDeployment = {
  __typename: 'AccessDeployment';
  components: Array<AccessComponent>;
  sn: Scalars['String']['output'];
};

export type AccessDevice = {
  __typename: 'AccessDevice';
  channels: Scalars['Int']['output'];
  current_card_tag: Scalars['String']['output'];
  device: Device;
  flags: AccessDeviceFlags;
  last_status?: Maybe<Scalars['Time']['output']>;
  reported_deployment?: Maybe<AccessDeployment>;
  sealed_deployment?: Maybe<AccessDeployment>;
  session_start?: Maybe<Scalars['Time']['output']>;
  temp_duration: Scalars['Int']['output'];
};

export type AccessDeviceFlags = {
  __typename: 'AccessDeviceFlags';
  lock_when_idle: Scalars['Boolean']['output'];
  restart_when_unused: Scalars['Boolean']['output'];
  welcoming: Scalars['Boolean']['output'];
};

export type Announcement = {
  __typename: 'Announcement';
  body: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  makerspace_id?: Maybe<Scalars['ID']['output']>;
  title: Scalars['String']['output'];
};

export type AnonymousGroup = {
  __typename: 'AnonymousGroup';
  id: Scalars['ID']['output'];
  members: Array<User>;
  subgroups: Array<Group>;
};

export type AuthProvider = {
  __typename: 'AuthProvider';
  ImageURL: Scalars['String']['output'];
  Name: Scalars['String']['output'];
  PluginId: Scalars['String']['output'];
};

export type CustomLink = {
  __typename: 'CustomLink';
  long_url: Scalars['String']['output'];
  short_url: Scalars['String']['output'];
};

export type DefaultHours = {
  __typename: 'DefaultHours';
  close_time?: Maybe<Scalars['ClockTime']['output']>;
  closed: Scalars['Boolean']['output'];
  day_of_week: Scalars['Int']['output'];
  makerspace_id: Scalars['ID']['output'];
  open_time?: Maybe<Scalars['ClockTime']['output']>;
};

export type Device = {
  __typename: 'Device';
  firmware?: Maybe<Scalars['String']['output']>;
  hardware?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  key_cycle: Scalars['Int']['output'];
  makerspace_id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  paired: Scalars['Time']['output'];
  sn: Scalars['String']['output'];
  target_firmware?: Maybe<Scalars['String']['output']>;
};

export type Dispenser = {
  __typename: 'Dispenser';
  cards_left: Scalars['Int']['output'];
  device_id: Scalars['ID']['output'];
  error?: Maybe<DispenserError>;
};

export enum DispenserError {
  CardStuck = 'CARD_STUCK',
  OutOfCards = 'OUT_OF_CARDS'
}

export type Equipment = {
  __typename: 'Equipment';
  description: Scalars['String']['output'];
  hidden: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  image_id?: Maybe<Scalars['ID']['output']>;
  name: Scalars['String']['output'];
  needs_welcome: Scalars['Boolean']['output'];
  requires_in_person: Scalars['Boolean']['output'];
  requires_trainer: Scalars['Boolean']['output'];
  reservable: Scalars['Boolean']['output'];
  reservation_instructions: Scalars['String']['output'];
  reservation_only: Scalars['Boolean']['output'];
  sign_off_url: Scalars['String']['output'];
  sop_url: Scalars['String']['output'];
  sub_name: Scalars['String']['output'];
  zone_id: Scalars['ID']['output'];
};

export type EquipmentInstance = {
  __typename: 'EquipmentInstance';
  access_channel_id?: Maybe<Scalars['ID']['output']>;
  equipment_id: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Group = {
  __typename: 'Group';
  description: Scalars['String']['output'];
  directManagedGroups: Array<Group>;
  directMembers: Array<MembershipToGroup>;
  directSubGroups: Array<Group>;
  id: Scalars['ID']['output'];
  manager_id: Scalars['ID']['output'];
  members: Array<MembershipToGroup>;
  name: Scalars['String']['output'];
};

export enum GroupViewPermission {
  SeeAll = 'SEE_ALL',
  SeeNone = 'SEE_NONE',
  SeeSelf = 'SEE_SELF'
}

export type Hold = {
  __typename: 'Hold';
  create_date: Scalars['Time']['output'];
  creator_id: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  reason: Scalars['String']['output'];
  remove_date?: Maybe<Scalars['Time']['output']>;
  remover_id?: Maybe<Scalars['ID']['output']>;
  target_id: Scalars['ID']['output'];
};

export type Image = {
  __typename: 'Image';
  id: Scalars['ID']['output'];
  identifier: Scalars['String']['output'];
};

export type ImageBlock = {
  __typename: 'ImageBlock';
  block_id: Scalars['String']['output'];
  content: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type Makerspace = {
  __typename: 'Makerspace';
  description: Scalars['String']['output'];
  docs_url: Scalars['String']['output'];
  hidden: Scalars['Boolean']['output'];
  hours: Array<MakerspaceHours>;
  id: Scalars['ID']['output'];
  image_id?: Maybe<Scalars['Int']['output']>;
  managerAnonymousGroup?: Maybe<AnonymousGroup>;
  managers: Array<User>;
  name: Scalars['String']['output'];
  staff: Array<User>;
  staffAnonymousGroup?: Maybe<AnonymousGroup>;
  subtitle: Scalars['String']['output'];
  timezone: Scalars['String']['output'];
  zones: Array<Zone>;
};

export type MakerspaceHours = DefaultHours | SpecialHours;

export type MembershipToGroup = {
  __typename: 'MembershipToGroup';
  User: User;
  UserId: Scalars['ID']['output'];
  ViewPermission: GroupViewPermission;
};

export type Mutation = {
  __typename: 'Mutation';
  addUserToGroup: Scalars['Boolean']['output'];
  createMakerspace: Scalars['ID']['output'];
  deleteMakerspace: Scalars['Boolean']['output'];
  setManagerSubgroups: Scalars['Boolean']['output'];
  setStaffSubgroups: Scalars['Boolean']['output'];
};


export type MutationAddUserToGroupArgs = {
  groupID: Scalars['ID']['input'];
  perms: GroupViewPermission;
  userID: Scalars['ID']['input'];
};


export type MutationCreateMakerspaceArgs = {
  hidden: Scalars['Boolean']['input'];
  name: Scalars['String']['input'];
};


export type MutationDeleteMakerspaceArgs = {
  id: Scalars['ID']['input'];
};


export type MutationSetManagerSubgroupsArgs = {
  makerspaceId: Scalars['ID']['input'];
  subgroups: Array<Scalars['Int']['input']>;
};


export type MutationSetStaffSubgroupsArgs = {
  makerspaceId: Scalars['ID']['input'];
  subgroups: Array<Scalars['Int']['input']>;
};

export type OptionBlock = {
  __typename: 'OptionBlock';
  affirmation: Scalars['String']['output'];
  block_id: Scalars['String']['output'];
  content: Scalars['String']['output'];
  hint: Scalars['String']['output'];
  options: Array<OptionBlockOption>;
  type: Scalars['String']['output'];
};

export type OptionBlockOption = {
  __typename: 'OptionBlockOption';
  correct?: Maybe<Scalars['Boolean']['output']>;
  text: Scalars['String']['output'];
};

export type Organization = {
  __typename: 'Organization';
  display_name: Scalars['String']['output'];
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  notes: Scalars['String']['output'];
};

export type Query = {
  __typename: 'Query';
  accessDevice?: Maybe<AccessDevice>;
  authProviders: Array<AuthProvider>;
  canGroupManageGroup: Scalars['Boolean']['output'];
  canUserManageGroup: Scalars['Boolean']['output'];
  currentUser?: Maybe<User>;
  device?: Maybe<Device>;
  group: Group;
  isUserInGroup: Scalars['Boolean']['output'];
  isUserInGroupDirectly: Scalars['Boolean']['output'];
  makerspace?: Maybe<Makerspace>;
  makerspaces: Array<Makerspace>;
  user: User;
  zone: Zone;
  zonesByMakerspaceId: Array<Zone>;
};


export type QueryAccessDeviceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCanGroupManageGroupArgs = {
  groupID: Scalars['ID']['input'];
  managerID: Scalars['ID']['input'];
};


export type QueryCanUserManageGroupArgs = {
  groupID: Scalars['ID']['input'];
  managerID: Scalars['ID']['input'];
};


export type QueryDeviceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGroupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryIsUserInGroupArgs = {
  groupID: Scalars['ID']['input'];
  userID: Scalars['ID']['input'];
};


export type QueryIsUserInGroupDirectlyArgs = {
  groupID: Scalars['ID']['input'];
  userID: Scalars['ID']['input'];
};


export type QueryMakerspaceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryUserArgs = {
  id: Scalars['ID']['input'];
};


export type QueryZoneArgs = {
  id: Scalars['ID']['input'];
};


export type QueryZonesByMakerspaceIdArgs = {
  makerspace_id: Scalars['ID']['input'];
};

export type Reservation = {
  __typename: 'Reservation';
  approved: Scalars['Boolean']['output'];
  description: Scalars['String']['output'];
  end_time: Scalars['Time']['output'];
  equipment_id: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  organization_id?: Maybe<Scalars['ID']['output']>;
  start_time: Scalars['Time']['output'];
  user_id?: Maybe<Scalars['ID']['output']>;
};

export type Restriction = {
  __typename: 'Restriction';
  create_date: Scalars['Time']['output'];
  creator_id: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  makerspace_id: Scalars['ID']['output'];
  reason: Scalars['String']['output'];
  target_id: Scalars['ID']['output'];
};

export type ShortAnswerBlock = {
  __typename: 'ShortAnswerBlock';
  affirmation: Scalars['String']['output'];
  answer?: Maybe<Scalars['String']['output']>;
  block_id: Scalars['String']['output'];
  content: Scalars['String']['output'];
  hint: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type SpecialHours = {
  __typename: 'SpecialHours';
  close_time?: Maybe<Scalars['ClockTime']['output']>;
  closed: Scalars['Boolean']['output'];
  makerspace_id: Scalars['ID']['output'];
  open_time?: Maybe<Scalars['ClockTime']['output']>;
  special_date: Scalars['Date']['output'];
};

export type TempCard = {
  __typename: 'TempCard';
  card_tag: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  issued: Scalars['Time']['output'];
  user_id: Scalars['ID']['output'];
};

export type TextBlock = {
  __typename: 'TextBlock';
  block_id: Scalars['String']['output'];
  content: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type Training = {
  __typename: 'Training';
  blocks: Array<TrainingBlock>;
  id: Scalars['ID']['output'];
  makerspace_id?: Maybe<Scalars['ID']['output']>;
  name: Scalars['String']['output'];
};

export type TrainingBlock = ImageBlock | OptionBlock | ShortAnswerBlock | TextBlock;

export type User = {
  __typename: 'User';
  archived: Scalars['Boolean']['output'];
  email: Scalars['String']['output'];
  force_archive?: Maybe<Scalars['Boolean']['output']>;
  full_name: Scalars['String']['output'];
  groups: Array<Group>;
  id: Scalars['ID']['output'];
  join_date: Scalars['Time']['output'];
  notes: Scalars['String']['output'];
  preferred_name: Scalars['String']['output'];
  pronouns: Scalars['String']['output'];
  setup_complete: Scalars['Boolean']['output'];
};

export type Zone = {
  __typename: 'Zone';
  hidden: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  makerspace_id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type AuthButtonFieldsFragment = { __typename: 'AuthProvider', Name: string, ImageURL: string, PluginId: string };

export type UserFragment = { __typename: 'User', id: string, email: string, full_name: string, preferred_name: string, pronouns: string, join_date: unknown, setup_complete: boolean, archived: boolean, notes: string, force_archive: boolean | null, groups: Array<{ __typename: 'Group', id: string }> };

export type GetCurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCurrentUserQuery = { currentUser: { __typename: 'User', id: string, email: string, full_name: string, preferred_name: string, pronouns: string, join_date: unknown, setup_complete: boolean, archived: boolean, notes: string, force_archive: boolean | null, groups: Array<{ __typename: 'Group', id: string }> } | null };

export type MakerspaceCardFieldsFragment = { __typename: 'Makerspace', id: string, name: string, hidden: boolean, subtitle: string };

export type GetMakerspacesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMakerspacesQuery = { makerspaces: Array<{ __typename: 'Makerspace', id: string, name: string, hidden: boolean, subtitle: string }> };

export type AuthProvidersQueryVariables = Exact<{ [key: string]: never; }>;


export type AuthProvidersQuery = { authProviders: Array<{ __typename: 'AuthProvider', Name: string, ImageURL: string, PluginId: string }> };

export const AuthButtonFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AuthButtonFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AuthProvider"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"Name"}},{"kind":"Field","name":{"kind":"Name","value":"ImageURL"}},{"kind":"Field","name":{"kind":"Name","value":"PluginId"}}]}}]} as unknown as DocumentNode<AuthButtonFieldsFragment, unknown>;
export const UserFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"User"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"full_name"}},{"kind":"Field","name":{"kind":"Name","value":"preferred_name"}},{"kind":"Field","name":{"kind":"Name","value":"pronouns"}},{"kind":"Field","name":{"kind":"Name","value":"join_date"}},{"kind":"Field","name":{"kind":"Name","value":"setup_complete"}},{"kind":"Field","name":{"kind":"Name","value":"archived"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"force_archive"}},{"kind":"Field","name":{"kind":"Name","value":"groups"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<UserFragment, unknown>;
export const MakerspaceCardFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MakerspaceCardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Makerspace"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"hidden"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}}]}}]} as unknown as DocumentNode<MakerspaceCardFieldsFragment, unknown>;
export const GetCurrentUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCurrentUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"currentUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"User"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"User"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"full_name"}},{"kind":"Field","name":{"kind":"Name","value":"preferred_name"}},{"kind":"Field","name":{"kind":"Name","value":"pronouns"}},{"kind":"Field","name":{"kind":"Name","value":"join_date"}},{"kind":"Field","name":{"kind":"Name","value":"setup_complete"}},{"kind":"Field","name":{"kind":"Name","value":"archived"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"force_archive"}},{"kind":"Field","name":{"kind":"Name","value":"groups"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GetCurrentUserQuery, GetCurrentUserQueryVariables>;
export const GetMakerspacesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"getMakerspaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"makerspaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MakerspaceCardFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MakerspaceCardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Makerspace"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"hidden"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}}]}}]} as unknown as DocumentNode<GetMakerspacesQuery, GetMakerspacesQueryVariables>;
export const AuthProvidersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AuthProviders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"authProviders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AuthButtonFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AuthButtonFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AuthProvider"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"Name"}},{"kind":"Field","name":{"kind":"Name","value":"ImageURL"}},{"kind":"Field","name":{"kind":"Name","value":"PluginId"}}]}}]} as unknown as DocumentNode<AuthProvidersQuery, AuthProvidersQueryVariables>;