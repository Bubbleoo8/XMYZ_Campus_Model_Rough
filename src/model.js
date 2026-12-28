import {noticeMat} from './parts.js'
import {undercroft} from './undercroft.js'
import {T,sceneModel,at,storey as F,box,section,tile,finish,setSeed} from './core.js'
import {surfaces} from './surfaces.js'
import {foliageMaterials} from './garden.js'
import {academics} from './academic.js'
import {northernBuildings} from './north.js'
import {library} from './library.js'
import {axis} from './axis.js'
import {field} from './field.js'
import {gym} from './gym.js'
import {classroom} from './classroom.js'

import {celebration} from './celebration.js'
import {corridor} from './corridor.js'
import {seal} from './seal.js'
import {coveredCourt} from './covered.js'
import {groundwork} from './grounds.js'
import {surroundings} from './horizon.js'
import {setLayout} from './layout.js'
export function createCampus(){
 surfaces();foliageMaterials();noticeMat();setSeed(772)
 section('00 校园基底',()=>box(-46,-.218,-41,324,.396,298,'Grass'))
 field();gym()
 at(0,F,0,0,()=>{academics();library();axis();classroom();seal()})
 corridor();groundwork();undercroft();northernBuildings();coveredCourt();celebration()
 surroundings()
 setLayout()
 return finish()
}
