import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  UseGuards,
  BadRequestException,
  HttpCode,
  HttpStatus,
  Post,
  ForbiddenException,
} from "@nestjs/common";
import { isEmpty } from "lodash";
import { AdminsService } from "./admins.service";
import { FindOneResponseDto, UpdateAdminDto } from "./dto";
import { AtGuard } from "src/auth/guards";
import { AdminsAuthorizationsGuard } from "./guards";
import { InvitesDto } from "./dto/invites.dto";
import { ChowGuard } from "./guards/chow.guard";
import { UpdatePasswordDto } from "./dto/update-password.dto";
import { AdminDecorator } from "src/utils/admin.decorator";
import { type Admin } from "@chow/shared";

@Controller("admins")
export class AdminsController {
  constructor(private adminsService: AdminsService) {}

  @Patch("password")
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AtGuard)
  async updatePassword(
    @AdminDecorator() admin: Admin,
    @Body() input: UpdatePasswordDto,
  ) {
    return this.adminsService.updatePassword(admin.id, input);
  }

  @Post("invites")
  @UseGuards(ChowGuard)
  async invites(@Body() dto: InvitesDto) {
    return this.adminsService.invites(dto);
  }

  /**
   * Returns user found by id.
   *
   * @param id User id
   * @returns Found user
   */
  @Get(":id")
  @UseGuards(AtGuard)
  async findOne(
    @AdminDecorator() admin: Admin,
    @Param("id") id: string,
  ): Promise<FindOneResponseDto> {
    if (admin.id !== parseInt(id)) {
      throw new ForbiddenException();
    }

    const result = await this.adminsService.findOne(+id);
    if (!result) {
      throw new NotFoundException();
    }

    return result;
  }

  /**
   * Handles the update of an admin.
   *
   * @param id Admin id
   * @param updateAdminDto Update data
   * @returns Updated admin
   */
  @Patch(":id")
  @UseGuards(AtGuard, AdminsAuthorizationsGuard)
  update(@Param("id") id: number, @Body() updateAdminDto: UpdateAdminDto) {
    if (isEmpty(updateAdminDto)) {
      throw new BadRequestException();
    }

    return this.adminsService.update(id, updateAdminDto);
  }

  /**
   * Handles the delete of an admin.
   *
   * @param id Admin id
   * @returns No content
   */
  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AtGuard, AdminsAuthorizationsGuard)
  remove(@Param("id") id: string) {
    return this.adminsService.remove(+id);
  }

  /**
   * Finds admins projects.
   *
   * @param id Admin id
   * @returns Admins projects
   */
  @Get(":id/projects")
  @UseGuards(AtGuard, AdminsAuthorizationsGuard)
  findAllprojects(@Param("id") id: number) {
    return this.adminsService.findAllProjects(id);
  }
}
