#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/5881509c4f50efb2182aa5ff74a11323fdac0a03a10431894d93f3df3ea0ba49/contract';
import endContract from '../../snapshots/5881509c4f50efb2182aa5ff74a11323fdac0a03a10431894d93f3df3ea0ba49/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/8419ed13449483b9af0056eabcd7779b71ae3ec7af91d8c569d83dc32bd27432/contract';
import startContract from '../../snapshots/8419ed13449483b9af0056eabcd7779b71ae3ec7af91d8c569d83dc32bd27432/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropNotNull({ schema: 'public', table: 'User', column: 'photo' })];
  }
}

MigrationCLI.run(import.meta.url, M);
