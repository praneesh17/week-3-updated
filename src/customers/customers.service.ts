import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Customer, CustomerDocument } from './schemas/customer.schema';
import { Model } from 'mongoose';

@Injectable()
export class CustomersService {
  constructor(
    @InjectModel(Customer.name)
    private customerModel: Model<CustomerDocument>,
  ) {}

  // CREATE
  async create(data: any) {
    const newCustomer = new this.customerModel(data);
    return newCustomer.save();
  }

  // READ + FILTER + PAGINATION
  async findAll(page = 1, limit = 10, name?: string) {
    const filter = name ? { name: new RegExp(name, 'i') } : {};

    return this.customerModel
      .find(filter)
      .select('name email phone')
      .skip((page - 1) * limit)
      .limit(Number(limit));
  }

  // UPDATE
  async update(id: string, data: any) {
    return this.customerModel.findByIdAndUpdate(id, data, {
      new: true,
    });
  }

  // DELETE
  async remove(id: string) {
    return this.customerModel.findByIdAndDelete(id);
  }
}