declare module "three/examples/jsm/loaders/OBJLoader" {
  import { Group, Loader } from "three";

  export class OBJLoader extends Loader {
    constructor(manager?: any);
    load(url: string, onLoad: (object: Group) => void, onProgress?: (event: ProgressEvent) => void, onError?: (event: ErrorEvent) => void): void;
    parse(text: string, path?: string): Group;
  }
}

declare module "three/examples/jsm/loaders/MTLLoader" {
  import { Loader } from "three";

  export class MTLLoader extends Loader {
    constructor(manager?: any);
    load(url: string, onLoad: (materialsCreator: any) => void, onProgress?: (event: ProgressEvent) => void, onError?: (event: ErrorEvent) => void): void;
  }
}
