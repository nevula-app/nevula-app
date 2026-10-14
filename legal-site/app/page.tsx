// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 NEVULA Technologies LTD
//
// This file is part of NEVULA.
// NEVULA is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, version 3.

import type { Metadata } from 'next';
import HomePage from '@/components/home-page';

export const metadata: Metadata = {
  title: 'Private Android space',
  description:
    'Private Android space: chats, gallery and more. Optionally disguised as a calculator — without email, without phone number.',
};

export default function Home() {
  return <HomePage />;
}
