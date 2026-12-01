import type { Localized } from '../../i18n/types'
import { bankingDoc } from './banking'
import { customersDoc } from './customers'
import { dontbemeanDoc } from './dontbemean'
import type { ProjectDoc } from './types'

export const projectDocs: Record<string, Localized<ProjectDoc>> = {
  dontbemean: dontbemeanDoc,
  'banking-api': bankingDoc,
  'customers-api': customersDoc,
}

export type { DocPage, ProjectDoc } from './types'
