import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the DevExtreme widgets', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await vi.waitFor(() => {
      expect(element.querySelectorAll('.dx-datagrid .dx-data-row').length).toBe(5);
      expect(element.querySelector('dx-chart .dxc-markers rect')).not.toBeNull();
    });
  });
});
