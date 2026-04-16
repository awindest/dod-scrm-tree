import { json } from '@sveltejs/kit'
import data from './DoD_SCRM_Attribute_Mapping.json'

export async function GET() {
	return json(data)
}
