"""add provider column to accounts

Revision ID: 20260330_000000_add_account_provider
Revises: 20260325_000000_add_request_log_cost
Create Date: 2026-03-30
"""

from __future__ import annotations

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision = "20260330_000000_add_account_provider"
down_revision = "20260325_000000_add_request_log_cost"
branch_labels = None
depends_on = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    if not inspector.has_table("accounts"):
        return
    columns = {col["name"] for col in inspector.get_columns("accounts")}
    if "provider" in columns:
        return
    with op.batch_alter_table("accounts") as batch_op:
        batch_op.add_column(
            sa.Column("provider", sa.String(), nullable=False, server_default="openai")
        )


def downgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    if not inspector.has_table("accounts"):
        return
    columns = {col["name"] for col in inspector.get_columns("accounts")}
    if "provider" not in columns:
        return
    with op.batch_alter_table("accounts") as batch_op:
        batch_op.drop_column("provider")
