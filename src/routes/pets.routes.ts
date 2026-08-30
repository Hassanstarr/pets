import express from 'express'
import type {Router} from 'express'

import {getPets, getPetById} from '../controllers/pets.controllers'

import {validateNumericId, pleaseAuth} from '../middlerware/pets.middlerware'

export const petRouter:Router = express.Router()



petRouter.get('/', getPets)

petRouter.get('/:id',pleaseAuth, validateNumericId, getPetById)