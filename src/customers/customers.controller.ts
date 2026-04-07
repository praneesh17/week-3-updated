import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Delete,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
@Controller('customers')
export class CustomersController {
  constructor(private customersService: CustomersService) {}

  // CREATE
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: CreateCustomerDto) {
    return this.customersService.create(body);
  }

  // READ + FILTER + PAGINATION
  @Get()
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('name') name?: string,
  ) {
    return this.customersService.findAll(page, limit, name);
  }

  // UPDATE
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.customersService.update(id, body);
  }

  // DELETE
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.customersService.remove(id);
  }
}