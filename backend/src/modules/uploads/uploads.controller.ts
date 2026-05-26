import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UploadsService } from './uploads.service';

@ApiTags('uploads')
@Controller('uploads')
export class UploadsController {
  constructor(private readonly uploads: UploadsService) {}

  @Post('policy')
  policy(@Body() body: { folder?: string }) {
    return this.uploads.uploadPolicy(body.folder ?? 'healthaxis');
  }

  @Post('signature')
  signature(@Body() body: { folder?: string }) {
    return this.uploads.signature(body.folder ?? 'healthaxis');
  }
}
