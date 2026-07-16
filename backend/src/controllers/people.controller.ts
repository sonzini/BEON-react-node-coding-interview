import {
    JsonController,
    Get,
    HttpCode,
    NotFoundError,
    Param,
    QueryParam,
} from 'routing-controllers';
import { PeopleProcessing } from '../services/people_processing.service';

const peopleProcessing = new PeopleProcessing();
const PAGE_SIZE = 20;

@JsonController('/people', { transformResponse: false })
export default class PeopleController {
    @HttpCode(200)
    @Get('/all')
    getAllPeople(@QueryParam('s') search: string, @QueryParam('p') page: number = 0) {
        const people = peopleProcessing.getAll();

        if (!people) {
            throw new NotFoundError('No people found');
        }

        const filteredPeople = people.filter(p => `${p.first_name} ${p.last_name}`.includes(search))

        const paginatedPeople = filteredPeople.slice(PAGE_SIZE*page, (PAGE_SIZE*page)+PAGE_SIZE);

        return {
            data: paginatedPeople,
        };
    }

    @HttpCode(200)
    @Get('/:id')
    getPerson(@Param('id') id: number) {
        const person = peopleProcessing.getById(id);

        if (!person) {
            throw new NotFoundError('No person found');
        }

        return {
            data: person,
        };
    }
}
