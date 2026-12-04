package route

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

type response struct {
	Status int       `json:"status"`
	Data   *result   `json:"data"`
	Error  *apiError `json:"error"`
	Meta   meta      `json:"meta"`
}

func check(t *testing.T, year string) (int, response) {
	t.Helper()
	req := httptest.NewRequest(http.MethodGet, "/api/go/check/"+year, nil)
	req.SetPathValue("year", year)
	rec := httptest.NewRecorder()

	GET(rec, req)

	if got := rec.Header().Get("Content-Type"); got != "application/json" {
		t.Fatalf("Content-Type = %q, want application/json", got)
	}
	var body response
	if err := json.NewDecoder(rec.Body).Decode(&body); err != nil {
		t.Fatalf("decode body: %v", err)
	}
	if body.Meta.Timestamp == "" {
		t.Fatal("meta.timestamp is empty")
	}
	return rec.Code, body
}

func TestGETValidYears(t *testing.T) {
	tests := []struct {
		year string
		want result
	}{
		{"2024", result{IsLeapYear: true, DaysInFebruary: 29, NextLeapYear: 2028, YearChecked: 2024}},
		{"2025", result{IsLeapYear: false, DaysInFebruary: 28, NextLeapYear: 2028, YearChecked: 2025}},
		{"2000", result{IsLeapYear: true, DaysInFebruary: 29, NextLeapYear: 2004, YearChecked: 2000}},
		{"2100", result{IsLeapYear: false, DaysInFebruary: 28, NextLeapYear: 2104, YearChecked: 2100}},
		{"2096", result{IsLeapYear: true, DaysInFebruary: 29, NextLeapYear: 2104, YearChecked: 2096}},
		{"1582", result{IsLeapYear: false, DaysInFebruary: 28, NextLeapYear: 1584, YearChecked: 1582}},
		{"9999", result{IsLeapYear: false, DaysInFebruary: 28, NextLeapYear: 10000, YearChecked: 9999}},
	}

	for _, tt := range tests {
		t.Run(tt.year, func(t *testing.T) {
			code, body := check(t, tt.year)
			if code != http.StatusOK || body.Status != http.StatusOK {
				t.Fatalf("status = %d (body %d), want 200", code, body.Status)
			}
			if body.Error != nil {
				t.Fatalf("unexpected error: %+v", body.Error)
			}
			if body.Data == nil || *body.Data != tt.want {
				t.Fatalf("data = %+v, want %+v", body.Data, tt.want)
			}
		})
	}
}

func TestGETInvalidYears(t *testing.T) {
	for _, year := range []string{"1581", "10000", "-4", "abc", "2024.5", ""} {
		t.Run(year, func(t *testing.T) {
			code, body := check(t, year)
			if code != http.StatusBadRequest || body.Status != http.StatusBadRequest {
				t.Fatalf("status = %d (body %d), want 400", code, body.Status)
			}
			if body.Data != nil {
				t.Fatalf("unexpected data: %+v", body.Data)
			}
			if body.Error == nil || body.Error.Code != "400" || body.Error.Message == "" {
				t.Fatalf("error = %+v, want code 400 with a message", body.Error)
			}
		})
	}
}
