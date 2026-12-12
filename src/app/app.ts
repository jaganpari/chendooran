
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  currentYear = new Date().getFullYear();

  menuOpen = false;

  selectedImageIndex: number | null = null;

  services = [
    {
      icon: '⚡',
      title: 'Electrical Fittings & Fixtures',
      description: 'Electrical fittings, fixtures repairing and maintenance.'
    },
    {
      icon: '⚙️',
      title: 'Electromechanical Equipment',
      description: 'Electromechanical equipment installation and maintenance.'
    },
    {
      icon: '🏠',
      title: 'False Ceiling & Partitions',
      description: 'False ceiling and light partitions installation.'
    },
    {
      icon: '🪑',
      title: 'Wood Flooring',
      description: 'Carpentry and wood flooring works.'
    },
    {
      icon: '🚿',
      title: 'Sanitary & Plumbing',
      description: 'Sanitary installation and pipes repairing.'
    },
    {
      icon: '📡',
      title: 'Communication Systems',
      description: 'Wired and wireless communication systems installation.'
    },
    {
      icon: '🧹',
      title: 'Building Cleaning',
      description: 'Building cleaning services.'
    },
    {
      icon: '🧱',
      title: 'Plaster Works',
      description: 'Plaster works for building interiors and surfaces.'
    },
    {
      icon: '🔲',
      title: 'Floor & Wall Tiling',
      description: 'Floor and wall tiling works.'
    },
    {
      icon: '❄️',
      title: 'Air Conditioning & Ventilation',
      description: 'Air-conditioning, ventilation and air filtration systems installation and maintenance.'
    },
    {
      icon: '🪑',
      title: 'Marble Fixing & Polishing',
      description: 'Professional marble installation, fixing, polishing, grinding and restoration services.'
    },
    {
      icon: '🏗️',
      title: 'Rebar Fixing',
      description: 'Reinforcement steel bar cutting, bending, tying and installation for concrete structures.'
    },
    {
      icon: '🧱',
      title: 'Block Work',
      description: 'Professional blockwork services, including concrete block laying, wall construction and partition installation.'
    },
    {
      icon: '🎨',
      title: 'Painting Works',
      description: 'Professional interior and exterior painting, wall coating, surface preparation and decorative finishing services.'
    },
    {
      icon: '🪑',
      title: 'Carpentry finishing and shuttering',
      description: 'Carpentry and wood flooring works.'
    }
  ];

  galleryImages = [
    {
      title: 'Electrical Installation',
      category: 'Electrical Fittings & Maintenance',
      image: 'projects/electrical.jpg'
    },
    {
      title: 'Electromechanical Works',
      category: 'Equipment Installation & Maintenance',
      image: 'projects/electromechanical.jpg'
    },
    {
      title: 'False Ceiling Works',
      category: 'False Ceiling & Light Partitions',
      image: 'projects/ceiling.jpg'
    },
    {
      title: 'Plumbing Works',
      category: 'Sanitary Installation & Pipe Repairing',
      image: 'projects/plumbing.jpg'
    },
    {
      title: 'Air Conditioning',
      category: 'HVAC Installation & Maintenance',
      image: 'projects/hvac.jpg'
    },
    {
      title: 'Building Maintenance',
      category: 'Building Cleaning Services',
      image: 'projects/cleaning.jpg'
    },
    {
      title: 'Marble Fixing',
      category: 'Marble Fixing',
      image: 'projects/marble-fix.jpeg'
    },
    {
      title: 'Marble Polishing',
      category: 'Marble Polishing',
      image: 'projects/marble-polish.jpeg'
    },
    {
      title: 'Rebar Fixing',
      category: 'Rebar Fixing',
      image: 'projects/rebar.jpeg'
    },
    {
      title: 'Block Works',
      category: 'Block Works',
      image: 'projects/block.jpeg'
    },
    {
      title: 'Plaster Works',
      category: 'Plaster Works',
      image: 'projects/plaster.jpeg'
    },
    {
      title: 'Carpentry Shuttering Works',
      category: 'Carpentry Shuttering Works',
      image: 'projects/carpentry-shuttering.jpeg'
    },
    {
      title: 'Carpentry Finishing Works',
      category: 'Carpentry Finishing Works',
      image: 'projects/carpentry-finishing.jpeg'
    },
    {
      title: 'Painting Works',
      category: 'Painting Works',
      image: 'projects/paint.jpeg'
    },
    {
      title: 'Painting Works',
      category: 'Painting Works',
      image: 'projects/paint2.jpeg'
    },
    {
      title: 'Rebar Fixing',
      category: 'Rebar Fixing',
      image: 'projects/rebar-works1.jpeg'
    },
    {
      title: 'Rebar Fixing',
      category: 'Rebar Fixing',
      image: 'projects/rebar-works2.jpeg'
    }
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  openGallery(index: number): void {
    this.selectedImageIndex = index;
    document.body.style.overflow = 'hidden';
  }

  closeGallery(): void {
    this.selectedImageIndex = null;
    document.body.style.overflow = '';
  }

  nextImage(event: Event): void {
    event.stopPropagation();

    if (this.selectedImageIndex !== null) {
      this.selectedImageIndex =
        (this.selectedImageIndex + 1) % this.galleryImages.length;
    }
  }

  previousImage(event: Event): void {
    event.stopPropagation();

    if (this.selectedImageIndex !== null) {
      this.selectedImageIndex =
        (this.selectedImageIndex - 1 + this.galleryImages.length) %
        this.galleryImages.length;
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedImageIndex !== null) {
      this.closeGallery();
    } else if (this.menuOpen) {
      this.closeMenu();
    }
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 768) {
      this.closeMenu();
    }
  }
}
