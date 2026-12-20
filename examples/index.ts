#!/usr/bin/env -S node -C landlubber:src

import landlubber from 'landlubber'

import * as adventure from './adventure.ts'
import * as hello from './hello.ts'

const commands = [adventure, hello]

await landlubber(commands).parse()
