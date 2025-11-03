import { SourceDto } from "./dto/source.dto";

export type UpdateSource = Partial<Omit<SourceDto, "id">>