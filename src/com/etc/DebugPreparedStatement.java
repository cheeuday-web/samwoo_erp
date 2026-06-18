package com.etc;

import java.math.BigDecimal;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class DebugPreparedStatement {
    private final PreparedStatement stmt;
    private final List<Object> parameters = new ArrayList<>();

    public DebugPreparedStatement(PreparedStatement stmt) {
        this.stmt = stmt;
    }

    public void setString(int parameterIndex, String value) throws SQLException {
        ensureCapacity(parameterIndex);
        parameters.set(parameterIndex - 1, value);
        stmt.setString(parameterIndex, value);
    }

    public void setInt(int parameterIndex, int value) throws SQLException {
        ensureCapacity(parameterIndex);
        parameters.set(parameterIndex - 1, value);
        stmt.setInt(parameterIndex, value);
    }

    public void setBigDecemal(int parameterIndex, BigDecimal value) throws SQLException {
        ensureCapacity(parameterIndex);
        parameters.set(parameterIndex - 1, value);
        stmt.setBigDecimal(parameterIndex, value);
    }

    public void setObject(int parameterIndex, Object value) throws SQLException {
        ensureCapacity(parameterIndex);
        parameters.set(parameterIndex - 1, value);
        stmt.setObject(parameterIndex, value);
    }

    private void ensureCapacity(int parameterIndex) {
        while (parameters.size() < parameterIndex) {
            parameters.add(null);
        }
    }

    public String getDebugSQL(String sql) {
        String debugSQL = sql;
        for (Object param : parameters) {
            debugSQL = debugSQL.replaceFirst("\\?", param == null ? "NULL" : "'" + param + "'");
        }
        return debugSQL;
    }

    public PreparedStatement getPreparedStatement() {
        return stmt;
    }
}