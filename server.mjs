#!/usr/bin/env node
import {createInterface} from 'node:readline'
import {createSession} from './tools.mjs'

const handle = createSession(message=>process.stdout.write(JSON.stringify(message)+'\n'))
for await (const line of createInterface({input:process.stdin,crlfDelay:Infinity})) handle(line)
